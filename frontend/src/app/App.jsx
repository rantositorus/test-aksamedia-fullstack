import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <Navbar />
      <Outlet />
    </div>
  );
}
