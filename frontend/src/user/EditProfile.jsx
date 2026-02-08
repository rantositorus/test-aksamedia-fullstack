import { useState } from "react";
import { getAuthUser, updateFullName } from "../auth/authservice";

export default function EditProfile() {
  const user = getAuthUser();
  const [name, setName] = useState(user.fullName);

  return (
    <div className="p-6">
      <input
        className="border p-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        className="ml-2 px-4 py-2 bg-black text-white"
        onClick={() => updateFullName(name)}
      >
        Save
      </button>
    </div>
  );
}
