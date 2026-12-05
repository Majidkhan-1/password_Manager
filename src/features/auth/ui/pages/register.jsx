
import { useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRoundPlus,
} from "lucide-react";
import useAuth from "../../hook/useAuth";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  let {register,handleSubmit,submitRegister,errors,isSubmitting,watch,Navigate} = useAuth() 

  const password = watch("password");

  const inputStyle =
    "w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2.5 pl-10 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 px-4 py-5 sm:px-6 sm:py-8 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-7">

        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
            <UserRoundPlus size={22} />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Get started by creating your account
          </p>
        </div>

        <form onSubmit={handleSubmit(submitRegister)} className="space-y-3">

          {/* Username */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Username
            </label>

            <div className="relative">
              <UserRoundPlus
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                size={17}
              />

              <input
                {...register("name", {
                  required: "Username is required",
                })}
                placeholder="Username"
                className={inputStyle}
              />
            </div>

            {errors.username && (
              <p className="mt-1 text-xs text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                size={17}
              />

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

          {/* Password and Confirm Password */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  size={17}
                />

                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  placeholder="Password"
                  className={`${inputStyle} pr-10`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-400"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                Confirm Password
              </label>

              <div className="relative">
                <LockKeyhole
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  size={17}
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                  placeholder="Confirm password"
                  className={`${inputStyle} pr-10`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-400"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {/* Terms */}
          <div>
            <label className="flex items-start gap-2 text-xs leading-5 text-slate-400 sm:text-sm">
              <input
                type="checkbox"
                {...register("terms", {
                  required: "Please accept the terms",
                })}
                className="mt-1 accent-sky-500"
              />
              I agree to the Terms of Service and Privacy Policy.
            </label>

            {errors.terms && (
              <p className="mt-1 text-xs text-red-400">
                {errors.terms.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-sky-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-5 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <button
            onClick={() => Navigate("/")}
            type="button"
            className="cursor-pointer font-semibold text-sky-400 hover:text-sky-300"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
