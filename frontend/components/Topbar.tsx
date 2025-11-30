"use client";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Topbar() {
  const router = useRouter();

  const logout = async () => {
    await axios.post("http://localhost:3000/admin/logout", {},
      { withCredentials: true }
    );
    router.push("/login");
  };

  return (
    <div className="h-16 bg-[#0f172a] text-white flex items-center justify-end px-6 shadow-md">
      <button
        onClick={logout}
        className="bg-[#3b82f6] px-4 py-2 rounded hover:bg-[#2563eb] transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
