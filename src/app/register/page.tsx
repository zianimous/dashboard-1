"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  IconMail,
  IconLock,
  IconEye,
  IconEyeOff,
  IconUser,
} from "@/components/icons";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, lowercase, and number";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      router.push("/");
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#101828] to-[#1a2238] dark:from-gray-50 dark:via-blue-50 dark:to-cyan-50">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 lg:px-6 xl:px-10 border-b border-white/10 dark:border-gray-200/20 bg-white/5 dark:bg-white/80 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Dashboards
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="h-10 px-4 rounded-xl font-medium border text-sm flex items-center justify-center border-white/20 dark:border-gray-300/50 bg-white/5 dark:bg-white text-white/70 dark:text-gray-700 hover:bg-white/10 dark:hover:bg-gray-100 transition-all"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="h-10 px-4 rounded-xl font-medium bg-gradient-to-r text-sm flex items-center justify-center from-cyan-500 to-blue-500 dark:from-cyan-600 dark:to-blue-600 text-white"
          >
            Sign Up
          </Link>
        </div>
      </header>

      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-4rem)]">
        <div className="w-full max-w-md">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text mb-2">
              Dashboards
            </h1>
            <p className="text-white/70 dark:text-gray-600 text-sm">
              Create your account to get started.
            </p>
          </div>

          {/* Register Card */}
          <div className="rounded-2xl border border-white/10 dark:border-gray-200/20 bg-white/5 dark:bg-white/80 backdrop-blur-xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-white/90 dark:text-gray-700 mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <IconUser
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400"
                  size={18}
                />
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full h-12 pl-10 pr-4 rounded-xl border ${
                    errors.name
                      ? "border-red-500/50 dark:border-red-400/50"
                      : "border-white/20 dark:border-gray-300/50"
                  } bg-white/10 dark:bg-white text-white dark:text-gray-900 placeholder:text-white/50 dark:placeholder:text-gray-400 outline-none focus:border-cyan-500/50 dark:focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-600/20 transition-all`}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm text-red-400 dark:text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-white/90 dark:text-gray-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <IconMail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400"
                  size={18}
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full h-12 pl-10 pr-4 rounded-xl border ${
                    errors.email
                      ? "border-red-500/50 dark:border-red-400/50"
                      : "border-white/20 dark:border-gray-300/50"
                  } bg-white/10 dark:bg-white text-white dark:text-gray-900 placeholder:text-white/50 dark:placeholder:text-gray-400 outline-none focus:border-cyan-500/50 dark:focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-600/20 transition-all`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-400 dark:text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-white/90 dark:text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <IconLock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400"
                  size={18}
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={`w-full h-12 pl-10 pr-12 rounded-xl border ${
                    errors.password
                      ? "border-red-500/50 dark:border-red-400/50"
                      : "border-white/20 dark:border-gray-300/50"
                  } bg-white/10 dark:bg-white text-white dark:text-gray-900 placeholder:text-white/50 dark:placeholder:text-gray-400 outline-none focus:border-cyan-500/50 dark:focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-600/20 transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400 hover:text-white dark:hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <IconEyeOff size={18} />
                  ) : (
                    <IconEye size={18} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400 dark:text-red-500">
                  {errors.password}
                </p>
              )}
              <p className="mt-1 text-xs text-white/50 dark:text-gray-500">
                Must contain uppercase, lowercase, and number
              </p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-white/90 dark:text-gray-700 mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <IconLock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400"
                  size={18}
                />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className={`w-full h-12 pl-10 pr-12 rounded-xl border ${
                    errors.confirmPassword
                      ? "border-red-500/50 dark:border-red-400/50"
                      : "border-white/20 dark:border-gray-300/50"
                  } bg-white/10 dark:bg-white text-white dark:text-gray-900 placeholder:text-white/50 dark:placeholder:text-gray-400 outline-none focus:border-cyan-500/50 dark:focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 dark:focus:ring-cyan-600/20 transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 dark:text-gray-400 hover:text-white dark:hover:text-gray-600 transition-colors"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <IconEyeOff size={18} />
                  ) : (
                    <IconEye size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400 dark:text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms Agreement */}
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 w-4 h-4 rounded border-white/20 dark:border-gray-300 bg-white/10 dark:bg-white text-cyan-500 focus:ring-cyan-500/20"
                required
              />
              <span className="text-sm text-white/70 dark:text-gray-600">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-cyan-400 dark:text-cyan-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-cyan-400 dark:text-cyan-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-600 dark:to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-cyan-500/25 dark:shadow-cyan-600/25 mt-6"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10 dark:border-gray-300/30" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/5 dark:bg-white/80 text-white/60 dark:text-gray-500">
                  Or sign up with
                </span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="h-12 flex items-center justify-center gap-2 rounded-xl border border-white/20 dark:border-gray-300/50 bg-white/5 dark:bg-white text-white/70 dark:text-gray-700 hover:bg-white/10 dark:hover:bg-gray-100 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="text-sm font-medium">Google</span>
              </button>
              <button
                type="button"
                className="h-12 flex items-center justify-center gap-2 rounded-xl border border-white/20 dark:border-gray-300/50 bg-white/5 dark:bg-white text-white/70 dark:text-gray-700 hover:bg-white/10 dark:hover:bg-gray-100 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span className="text-sm font-medium">GitHub</span>
              </button>
            </div>
          </form>

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-white/70 dark:text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-cyan-400 dark:text-cyan-600 hover:text-cyan-300 dark:hover:text-cyan-700 font-semibold transition-colors"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-white/50 dark:text-gray-500">
            <p>
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="hover:text-white dark:hover:text-gray-700 underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="hover:text-white dark:hover:text-gray-700 underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

