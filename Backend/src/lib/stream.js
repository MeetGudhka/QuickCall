import {StreamChat} from "stream-chat";
import dotenv from "dotenv";

dotenv.config();

const apiKey=process.env.STREAM_API_KEY;
const apiSecret=process.env.STREAM_API_SECRET;

if(!apiKey || !apiSecret){
   console.error("Stream API Key or Secret is missing");
}

const streamClient=StreamChat.getInstance(apiKey,apiSecret);

//upsert means create or update User based on the case 
//if user exist then it will update otherwise it will create a new user
export const upsertStreamUser=async (userData)=>{
   try{
      await streamClient.upsertUsers([userData]);
      return userData;
   }
   catch(error){
      console.log("Error while upserting Stream user: -> ",error);
   }
}


export const generateStreamToken=(userId)=>{
   try{
      //ensure that userId is a string
      const userIdStr = userId.toString();

      return streamClient.createToken(userIdStr);
   }
   catch(error){
      console.log("Error while generating Stream token: -> ",error);
      
   }
}