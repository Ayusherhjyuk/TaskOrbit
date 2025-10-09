"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userExists, setUserExists] = useState(false); // 👈 new

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGoogleLogin = async () => {
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setUserExists(false);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.message?.toLowerCase().includes("exists")) {
          // 👇 handle already existing user
          setUserExists(true);
          setError("User already exists. Click below to login.");
        } else {
          setError(data.message || "Registration failed");
        }
      } else {
        setSuccess("Registration successful! Redirecting...");
        setTimeout(() => router.push("/login"), 1500);
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Image */}
      <div className="hidden lg:block w-1/2 relative">
        <Image
          src="/loginpic.jpg"
          alt="Register"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right Form Section */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-6 sm:px-10">
        <div className="w-full max-w-md space-y-6">
          {/* Logo */}
          <div className="flex justify-center mb-2">
            <Image src="/logo.png" alt="Logo" width={160} height={50} />
          </div>

          <h2 className="text-2xl font-semibold text-center text-gray-800">
            You’re one click away
            <br /> from less busywork
          </h2>

          {/* Google Signup */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-2 hover:bg-gray-50 transition"
          >
            <Image
              src="/google.png"
              alt="Google"
              width={20}
              height={20}
              className="mr-2"
            />
            <span className="text-gray-700 font-medium">
              Sign Up with Google
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-4">
            <span className="flex-1 border-t border-gray-300"></span>
            <span className="text-gray-400 text-sm">Or</span>
            <span className="flex-1 border-t border-gray-300"></span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name<span className="text-red-500">*</span>
              </label>
              <input
                name="fullName"
                type="text"
                placeholder="John Doe"
                onChange={handleChange}
                value={form.fullName}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                name="email"
                type="email"
                placeholder="Example@site.com"
                onChange={handleChange}
                value={form.email}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                name="password"
                type="password"
                placeholder="Minimum 8 Characters"
                onChange={handleChange}
                value={form.password}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <div className="flex items-start gap-2 text-sm text-gray-600 mt-2">
              <input type="checkbox" className="mt-1 border-gray-300" required />
              <label>
                Agree to{" "}
                <a href="#" className="text-green-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-green-600 hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? "Registering..." : "Get Started"}
            </button>

            {/* Messages */}
            {error && (
              <p className="text-red-500 text-sm text-center mt-2">{error}</p>
            )}

<div className="text-center ">
  <p className="text-gray-600 text-sm">
    Already a user?
  </p>
  <button
    type="button"
    onClick={() => router.push("/login")}
    className="text-green-600 text-sm font-medium mt-1 hover:underline"
  >
    Go to Login →
  </button>
</div>


            {success && (
              <p className="text-green-600 text-sm text-center mt-2">
                {success}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
