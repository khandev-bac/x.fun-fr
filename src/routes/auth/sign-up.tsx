import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/auth/sign-up")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen w-screen bg-neutral-950 text-neutral-100 flex items-center justify-center px-4">
      <div className="w-full max-w-sm p-8 rounded-2xl bg-neutral-900 shadow-lg space-y-6">
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-neutral-50">
            Sign up or create an account
          </h1>
          <p className="text-sm text-neutral-400">
            Welcome! Please fill in your details to get started.
          </p>
        </div>

        {/* Google button */}
        <Button
          variant="outline"
          className="flex items-center justify-center gap-3 w-full border border-neutral-700 bg-transparent text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
        >
          <img
            src="/g.svg"
            alt="Google logo"
            className="w-5 h-5"
          />
          <span>Continue with Google</span>
        </Button>

        {/* Divider */}
        <div className="relative flex items-center">
          <div className="grow border-t border-neutral-700" />
          <span className="mx-3 text-sm text-neutral-500">or</span>
          <div className="grow border-t border-neutral-700" />
        </div>

        {/* Form */}
        <form className="w-full space-y-4">
          {/* Username */}
          <div className="space-y-1">
            <Label
              htmlFor="username"
              className="text-sm font-medium text-neutral-200"
            >
              Username
            </Label>
            <Input
              id="username"
              placeholder="Enter your username"
              className="bg-neutral-950 border-neutral-700 text-neutral-100 placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
            />
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-neutral-200"
            >
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="bg-neutral-950 border-neutral-700 text-neutral-100 placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <Label
              htmlFor="password"
              className="text-sm font-medium text-neutral-200"
            >
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="bg-neutral-950 border-neutral-700 text-neutral-100 placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
            />
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            className="w-full bg-[oklch(0.76_0.12_187.7)] hover:bg-[oklch(0.72_0.12_187.7)] text-neutral-900 font-medium mt-2"
          >
            Create Account
          </Button>
        </form>
      </div>
    </div>
  )
}
