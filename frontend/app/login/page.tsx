"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminApi } from "@/lib/api/admin";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setErrorMsg("");

      await adminApi.login(data);

      router.push("/");
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
      <div className="w-full max-w-md bg-[#1e293b]/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-[#334155]">
        <h1 className="text-3xl font-bold text-center mb-3 text-white tracking-wide">
          Admin Login
        </h1>
        <p className="text-center text-gray-400 mb-8 text-sm">
          Access your dashboard
        </p>

        {errorMsg && (
          <div className="bg-red-700/40 text-red-300 px-4 py-2 rounded-lg mb-4 text-sm border border-red-600/40">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-1 font-medium text-sm">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full px-4 py-3 rounded-lg border border-[#334155]
                         bg-[#0f172a] text-gray-200
                         focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              placeholder="email@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1 font-medium text-sm">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full px-4 py-3 rounded-lg border border-[#334155]
                         bg-[#0f172a] text-gray-200
                         focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg text-white font-semibold text-lg
                       bg-[#3b82f6] hover:bg-[#2563eb] 
                       shadow-lg hover:shadow-xl transition-all"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-8">
          © {new Date().getFullYear()} Company Internal System
        </p>
      </div>
    </div>
  );
}