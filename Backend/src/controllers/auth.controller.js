import { upsertStreamUser } from "../lib/stream.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export async function signup(req, res) {
   const { fullName, email, password } = req.body;

   try {

      if (!fullName || !email || !password) {
         return res.status(400).json({ message: "All fields are required" })
      }

      if (password.length < 6) {
         return res.status(400).json({ message: "Password must be at least 6 characters long" })
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         return res.status(400).json({ message: "Invalid email format" });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
         return res.status(400).json({ message: "Email already exists, please use a different one" });
      }

      const idx = Math.floor(Math.random() * 100) + 1;//generate number between 1 and 100
      const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;

      const newUser = await User.create({
         fullName,
         email,
         password,
         profilePic: randomAvatar,
      })

      //CREATE USER IN STREAM AS WELL
      try {
         await upsertStreamUser({
            id: newUser._id.toString(),
            name: newUser.fullName,
            image: newUser.profilePic || "",
         })
         // console.log(`Stream user created for ${newUser.fullName}`)
      }
      catch (error) {
         console.log("Error while creating Stream user: -> ", error);
      }


      const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET_KEY, {
         expiresIn: "7d"
      });

      res.cookie("jwt", token, {
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true,   //prevent XSS attacks
         sameSite: "strict",  //prevent CSRF attacks
         secure: process.env.NODE_ENV === "production"
      })

      res.status(201).json({ success: true, user: newUser })
   }
   catch (error) {
      console.log(`Error while user Signup: -> ${error}`);
      res.status(500).json({ message: "Internal Server Error" });
   }
}


export async function login(req, res) {
   try {
      const { email, password } = req.body;

      if (!email || !password) {
         return res.status(400).json({ message: "All fields are required" });
      }

      const user = await User.findOne({ email });
      if (!user) {
         return res.status(400).json({ message: "Invalid email or password" });
      }

      const isPasswordCorrect = await user.comparedPassword(password);
      if (!isPasswordCorrect) {
         return res.status(400).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
         expiresIn: "7d",
      });

      res.cookie("jwt", token, {
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true,   //prevent XSS attacks
         sameSite: "strict",  //prevent CSRF attacks
         secure: process.env.NODE_ENV === "production",
      });

      res.status(200).json({ success: true, user });
   }
   catch (error) {
      console.log(`Error while user Login: -> ${error}`);
      res.status(500).json({ message: "Internal Server Error" });
   }
}


export function logout(req, res) {
   res.clearCookie("jwt");
   res.status(200).json({ message: "Logout successful" });
}


export async function onboard(req, res) {
   try {
      const userId = req.user._id;
      const { fullName, bio, nativeLanguage, learningLanguage, learningProficiency, location } = req.body;

      if (!fullName || !bio || !nativeLanguage || !learningLanguage || !learningProficiency || !location) {
         return res.status(400).json({
            message: "All fields are required",
            missingFields: [
               !fullName && "fullName",
               !bio && "bio",
               !nativeLanguage && "nativeLanguage",
               !learningLanguage && "learningLanguage",
               !learningProficiency && "learningProficiency",
               !location && "location"
            ].filter(Boolean), //filter(Boolean) will remove all falsy values from the array,
         });
      }

      const updatedUser = await User.findByIdAndUpdate(userId, {
         ...req.body,
         isOnboarded: true,
      }, { new: true });
      // new: true is written so that it will give updated user if don't write new: true then it will give user details before update

      if (!updatedUser) {
         return res.status(400).json({ message: "User not found" });
      }


      //Update the user in the stream
      try {
         await upsertStreamUser({
            id: updatedUser._id.toString(),
            name: updatedUser.fullName,
            image: updatedUser.profilePic || "",
         });
         // console.log("Stream user updated after boarding for ", updatedUser.fullName);
      }
      catch (streamError) {
         console.log("Error while updating Stream user or during onboarding: -> ", streamError.message);
      }

      res.status(200).json({ success: true, user: updatedUser });

   }
   catch (error) {
      console.log("Onboarding error: -> ", error);
      res.status(500).json({ message: "Internal Server Error" });
   }
}
