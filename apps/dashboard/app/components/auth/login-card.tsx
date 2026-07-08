import Link from "next/link";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M21.805 12.23c0-.793-.07-1.556-.2-2.288H12v4.332h5.496a4.702 4.702 0 0 1-2.04 3.083v2.56h3.3c1.934-1.78 3.049-4.404 3.049-7.687Z" fill="#4285F4" />
      <path d="M12 22c2.754 0 5.064-.913 6.752-2.472l-3.3-2.56c-.912.612-2.08.974-3.452.974-2.654 0-4.903-1.79-5.706-4.2H2.883v2.642A10 10 0 0 0 12 22Z" fill="#34A853" />
      <path d="M6.294 13.742A5.99 5.99 0 0 1 6 11.999c0-.605.104-1.193.294-1.742V7.615H2.883A10 10 0 0 0 2 11.999c0 1.607.386 3.128 1.065 4.385l3.229-2.642Z" fill="#FBBC04" />
      <path d="M12 6.057c1.498 0 2.842.514 3.9 1.524l2.925-2.925C17.06 2.997 14.75 2 12 2a10 10 0 0 0-9.117 5.615l3.411 2.642c.803-2.41 3.052-4.2 5.706-4.2Z" fill="#EA4335" />
    </svg>
  );
}

export function LoginCard() {
  // TODO (Daniel):
  // Implement form state using useState.

  // TODO (Daniel):
  // Implement email validation.

  // TODO (Daniel):
  // Connect login API.

  // TODO (Daniel):
  // Redirect authenticated users.

  return (
    <section className="w-full max-w-md rounded-2xl border border-zinc-800/70 bg-zinc-950/85 p-6 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.85)] backdrop-blur sm:p-8">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-sm font-semibold text-zinc-100">
          LOGO
        </div>
        <h1 className="font-display text-2xl font-semibold text-zinc-100 sm:text-3xl">Welcome back</h1>
        <p className="mt-2 max-w-xs text-sm text-zinc-400">Sign in to access your dashboard and manage your workspace.</p>
      </div>

      <form className="space-y-5" noValidate>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-200">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-700/40"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="password" className="text-sm font-medium text-zinc-200">
              Password
            </label>
            <button
              type="button"
              className="text-xs font-medium text-zinc-400 transition hover:text-zinc-200 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600"
              aria-label="Show password"
            >
              Show
            </button>
          </div>
          {/* TODO (Daniel):
              Toggle password visibility. */}
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-700/40"
          />
        </div>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <label className="inline-flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              name="remember"
              className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-zinc-100 accent-zinc-200"
            />
            Remember me
          </label>
          {/* TODO (Daniel):
              Handle Remember Me. */}
          {/* TODO (Daniel):
              Add forgot-password navigation flow. */}
          <Link href="#" className="text-sm font-medium text-zinc-300 transition hover:text-zinc-100 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600">
            Forgot password?
          </Link>
        </div>

        {/* TODO (Daniel):
            Handle form submission. */}
        <button
          type="button"
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-100 px-4 text-sm font-semibold text-zinc-900 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
        >
          Log in
        </button>

        <div className="relative py-1" aria-hidden="true">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-800" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-zinc-950 px-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">Or continue with</span>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600"
        >
          <GoogleIcon />
          Continue with Google
        </button>
        {/* TODO (Daniel):
            Connect Google authentication. */}
      </form>

      <p className="mt-7 text-center text-sm text-zinc-400">
        Don&apos;t have an account?{" "}
        {/* TODO (Daniel):
            Add sign-up navigation. */}
        <Link href="#" className="font-medium text-zinc-200 underline-offset-4 transition hover:underline">
          Sign up
        </Link>
      </p>
    </section>
  );
}
