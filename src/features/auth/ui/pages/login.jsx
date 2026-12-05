
import React, { useState } from "react";

import { Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import useAuth from "../../hook/useAuth";

const Login = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

   let {register,handleSubmit,submitLogin,errors,isSubmitting,watch,Navigate} = useAuth()

 
  const inputStyle =
    "w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2.5 pl-10 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 px-4 py-5 sm:px-6 sm:py-8 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-7">

        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
            <LockKeyhole size={22} />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Sign in to continue to your account
          </p>
        </div>

        <form onSubmit={handleSubmit(submitLogin)} className="space-y-3">

          {/* Username */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Username
            </label>

            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={17} />

              <input
                {...register("username", {
                  required: "Username is required",
                })}
                placeholder="Enter your username"
                className={inputStyle}
              />
            </div>

            {errors.username && (
              <p className="mt-1 text-xs text-red-400">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={17} />

              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Enter a valid email",
                  },
                })}
                placeholder="you@example.com"
                className={inputStyle}
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={17} />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required",
                  },
                })}
                placeholder="Enter your password"
                className={`${inputStyle} pr-11`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-400"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 py-1 text-xs sm:text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="accent-sky-500"
              />
              Remember me
            </label>

            <button type="button" className="text-sky-400 hover:text-sky-300">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-sky-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <button onClick={()=>Navigate('/register')} type="button" className="cursor-pointer font-semibold text-sky-400 hover:text-sky-300">
            Create account
          </button>
        </p>

      </div>
    </div>
  );
};

export default Login;
