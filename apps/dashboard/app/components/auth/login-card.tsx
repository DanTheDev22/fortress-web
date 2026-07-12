"use client"

import { useForm, SubmitHandler } from "react-hook-form"
import { signIn } from "next-auth/react"
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from 'react';
import { useRouter } from 'next/navigation'

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
})

type Inputs = z.infer<typeof loginSchema>

function mapAuthError(error: string | undefined) {
  if (!error) {
    return "Unable to sign in right now. Please try again."
  }

  if (error.startsWith("RATE_LIMITED:")) {
    const seconds = Number(error.split(":")[1] ?? 0)
    const retryText = Number.isFinite(seconds) && seconds > 0 ? ` Try again in ${seconds}s.` : ""
    return `Too many failed attempts.${retryText}`
  }

  if (error === "CredentialsSignin") {
    return "Invalid username or password."
  }

  return "Unable to sign in right now. Please try again."
}

const DEV_AUTOFILL =
    process.env.NODE_ENV !== "production"
        ? { username: "admin", password: "12345" }
        : { username: "", password: "" }

export function LoginCard() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: DEV_AUTOFILL,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const router = useRouter()

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setSubmitError(null)
    setLoading(true)

    try {
      console.log("Attempting to sign in with:", data)
      const result = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        setSubmitError(mapAuthError(result.error));
        return;
      }

      router.push('/dashboard')
    } catch {
      setSubmitError("Unable to sign in right now. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
      <section className="w-full max-w-md rounded-2xl border border-zinc-800/70 bg-zinc-950/85 p-6 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.85)] backdrop-blur sm:p-8">
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium text-zinc-200">
              Username
            </label>
            <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="username"
                disabled={loading}
                className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-700/40 disabled:opacity-60"
                {...register("username")}
            />

            {errors.username && (
                <p className="text-sm text-red-500">{errors.username.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="password" className="text-sm font-medium text-zinc-200">
                Password
              </label>
              <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600"
                  aria-label="Show password"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                disabled={loading}
                className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-700/40 disabled:opacity-60"
                {...register("password")}
            />

            {errors.password && (
                <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {submitError && (
              <p
                  className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200"
                  role="alert"
                  aria-live="polite"
              >
                {submitError}
              </p>
          )}
          <button
              disabled={loading}
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-semibold text-zinc-900 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </section>
  );
}