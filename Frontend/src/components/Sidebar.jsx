// import React, { useState } from "react";
import useAuthUser from "../hooks/useAuthUser";
import { Link, useLocation } from "react-router";
import { BellIcon, HomeIcon, ShipWheelIcon, UserIcon } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

const Sidebar = () => {
  const { theme } = useThemeStore();

  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;


  // console.log(currentPath);
  return (
    <>
      <aside className="w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky top-0">
        <div className="p-5 border-base-300">
          <Link to={"/"} className="flex items-center gap-2.5">
            <ShipWheelIcon className="size-10 text-primary" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              QuickCall
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/"
            className={`btn justify-start group hover:btn-neutral w-full gap-3 px-3 normal-case ${
              currentPath === "/" ? "btn-neutral" : ""
            }`}
          >
            <HomeIcon
              className={`size-5 text-base-content opacity-70 ${
                theme === "light" ? "group-hover:text-white" : ""
              } ${currentPath === "/" ? "text-white" : ""}`}
            />
            <span>Home</span>
          </Link>

          <Link
            to="/friends"
            className={`btn justify-start group hover:btn-neutral w-full gap-3 px-3 normal-case ${
              currentPath === "/friends" ? "btn-neutral" : ""
            }`}
          >
            <UserIcon
              className={`size-5 text-base-content opacity-70 ${
                theme === "light" ? "group-hover:text-white" : ""
              } ${currentPath === "/friends" ? "text-white" : ""}`}
            />
            <span>Friends</span>
          </Link>

          <Link
            to="/notifications"
            className={`btn justify-start group hover:btn-neutral w-full gap-3 px-3 normal-case ${
              currentPath === "/notifications" ? "btn-neutral" : ""
            }`}
          >
            <BellIcon
              className={`size-5 text-base-content opacity-70 ${
                theme === "light" ? "group-hover:text-white" : ""
              } ${currentPath === "/notifications" ? "text-white" : ""}`}
            />
            <span>Notifications</span>
          </Link>
        </nav>

        {/* USER PROFILE SECTION */}
        <Link to="/onboarding" className="p-4 border-t border-base-300 mt-auto mb-auto hover:bg-base-300 transition-colors cursor-pointer block">
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img src={authUser?.profilePic?.includes('avatar.iran.liara.run') || !authUser?.profilePic ? `https://ui-avatars.com/api/?name=${encodeURIComponent(authUser?.fullName || 'User')}&background=random` : authUser?.profilePic} alt="User Avatar" />
              </div>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{authUser?.fullName}</p>
              <p className="text-xs text-success flex items-center gap-1">
                <span className="size-2 rounded-full bg-success inline-block" />
                Online
              </p>
            </div>
          </div>
        </Link>
      </aside>

    </>
  );
};

export default Sidebar;
