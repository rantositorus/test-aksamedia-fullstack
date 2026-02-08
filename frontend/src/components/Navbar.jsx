import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthUser, logout } from "../auth/authservice";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = getAuthUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between px-6 py-3 border-b bg-white dark:bg-gray-900 dark:border-gray-700">
      <span className="font-bold text-black dark:text-white">Dashboard</span>

      <div className="flex items-center gap-4">
        <ThemeToggle />

        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="text-black dark:text-white"
          >
            {user?.name || user?.username}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 border bg-white dark:bg-gray-800 dark:border-gray-700">
              <button
                className="block w-full px-4 py-2 text-left text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => navigate("/profile")}
              >
                Edit Profile
              </button>

              <button
                className="block w-full px-4 py-2 text-left text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
