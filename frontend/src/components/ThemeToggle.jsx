import { useState } from "react";
import { setTheme } from "../theme/themeservice";

export default function ThemeToggle() {
  const [open, setOpen] = useState(false);

  const choose = (mode) => {
    setTheme(mode);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="border px-3 py-1">
        Theme
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-32 border bg-white dark:bg-gray-800">
          <button
            className="block w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => choose("light")}
          >
            Light
          </button>

          <button
            className="block w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => choose("dark")}
          >
            {" "}
            Dark
          </button>

          <button
            className="block w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => choose("system")}
          >
            System
          </button>
        </div>
      )}
    </div>
  );
}
