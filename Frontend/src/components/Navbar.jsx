import React from "react";
import useAuthUser from "../hooks/useAuthUser.js";
import { Link, useLocation } from "react-router";
import useLogout from "../hooks/useLogout.js";
import { BellIcon, LogOutIcon, ShipWheelIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector.jsx";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat");

  // const queryClient = useQueryClient();
  // const { mutate: logoutMutation } = useMutation({
  //   mutationFn: logout,
  //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"] }),
  // });

  const { logoutMutation } = useLogout();

  return (
    <>
      <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between w-full">
            {/* LOGO - ON MOBILE OR CHAT PAGE */}
            <div className={isChatPage ? "flex items-center" : "flex items-center lg:hidden"}>
              <Link to="/" className="flex items-center gap-2.5">
                <ShipWheelIcon className="size-8 sm:size-9 text-primary" />
                <span className="text-2xl sm:text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
                  QuickCall
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 ml-auto">
              <Link to={"/notifications"}>
                <button className="btn btn-ghost btn-circle hover:bg-neutral">
                  <BellIcon className="h-6 w-6 text-base-content opacity-70" />
                </button>
              </Link>

              <ThemeSelector />

              <Link to="/onboarding" className="avatar cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-9 rounded-full">
                  <img
                    src={authUser?.profilePic?.includes('avatar.iran.liara.run') || !authUser?.profilePic ? `https://ui-avatars.com/api/?name=${encodeURIComponent(authUser?.fullName || 'User')}&background=random` : authUser?.profilePic}
                    alt="User Avatar"
                    rel="noreferrer"
                  />
                </div>
              </Link>

              {/* Logout button */}
              <button
                className="btn btn-ghost btn-circle hover:bg-neutral"
                onClick={logoutMutation}
              >
                <LogOutIcon className="h-6 w-6 text-base-content opacity-70" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
