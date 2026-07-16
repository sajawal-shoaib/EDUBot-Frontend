import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  Sparkles,
  Users,
  BookOpen,
} from "lucide-react";

import Button from "../ui/button";
import { useAuth } from "../hooks/use-auth";
import { ROUTES } from "../constants/routes";
import { cn } from "../utils/cn";

const DEMO_CREDENTIALS = { email: "demo@edubot.com", password: "demo1234" };

function GoogleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} {...props}>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.54 5.54 0 0 1-2.4 3.64v3.02h3.88c2.27-2.09 3.57-5.17 3.57-8.85Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3a7.4 7.4 0 0 1-11-3.9H.96v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.06 14.2a7.2 7.2 0 0 1 0-4.4V6.7H.96a12 12 0 0 0 0 10.6l4.1-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.35.6 4.6 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0A12 12 0 0 0 .96 6.7l4.1 3.1A7.16 7.16 0 0 1 12 4.75Z"
      />
    </svg>
  );
}

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function fillDemoCredentials() {
    setForm(DEMO_CREDENTIALS);
    setErrors({});
    setFormError("");
  }

  function validate() {
    const nextErrors = {};

    if (!form.email.trim()) nextErrors.email = "Email is required.";
    if (!form.password) nextErrors.password = "Password is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await login({ email: form.email, password: form.password });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setFormError(err.message || "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">

      {/* Left — brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 lg:flex lg:flex-col lg:justify-between lg:p-12">

        {/* Decorative glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <GraduationCap className="text-white" size={22} />
          </div>
          <span className="text-xl font-bold text-white">EDUBot</span>
        </div>

        {/* Heading + illustration */}
        <div className="relative z-10">
          <h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
            Welcome Back!
          </h1>
          <p className="mt-3 max-w-sm text-indigo-100">
            Sign in to continue your learning journey with EDUBot.
          </p>

          {/* Illustration composition */}
          <div className="relative mx-auto mt-12 flex h-64 w-64 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm" />
            <div className="absolute inset-6 rounded-full border border-white/20" />

            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-white/90 shadow-2xl">
              <BookOpen className="text-indigo-600" size={48} />
            </div>

            <div className="absolute -left-2 top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400 shadow-xl">
              <Sparkles className="text-white" size={22} />
            </div>

            <div className="absolute -right-4 bottom-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl">
              <GraduationCap className="text-indigo-600" size={26} />
            </div>
          </div>
        </div>

        {/* Trusted-by footer */}
        <div className="relative z-10 flex items-center gap-2 text-sm text-indigo-100">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            <Users size={14} />
          </div>
          Trusted by 10,000+ students across Pakistan
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex flex-col items-center justify-center bg-white px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">

          {/* Mobile-only logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <GraduationCap size={20} />
            </div>
            <span className="text-xl font-bold text-slate-900">EDUBot</span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Login to your account
          </h2>
          <p className="mt-2 text-slate-500">
            Enter your credentials to access your account.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                University Email
              </label>
              <div
                className={cn(
                  "flex items-center rounded-xl border px-4 transition",
                  errors.email
                    ? "border-red-300 focus-within:border-red-400"
                    : "border-slate-200 focus-within:border-indigo-400"
                )}
              >
                <Mail className="text-slate-400" size={18} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@university.edu"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div
                className={cn(
                  "flex items-center rounded-xl border px-4 transition",
                  errors.password
                    ? "border-red-300 focus-within:border-red-400"
                    : "border-slate-200 focus-within:border-indigo-400"
                )}
              >
                <Lock className="text-slate-400" size={18} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                />
                Remember me
              </label>
              <Link
                to={ROUTES.LOGIN}
                className="text-sm font-medium text-indigo-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {formError && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </p>
            )}

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Login
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="px-4 text-xs uppercase tracking-wide text-slate-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          {/* Google */}
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            <GoogleIcon />
            Continue with Google
          </button>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link
              to={ROUTES.REGISTER}
              className="font-semibold text-indigo-600 hover:underline"
            >
              Sign up
            </Link>
          </p>

          {/* Demo login hint */}
          <button
            onClick={fillDemoCredentials}
            className="mt-6 w-full rounded-xl bg-indigo-50 px-4 py-3 text-left text-sm text-indigo-700 transition hover:bg-indigo-100"
          >
            First time? Demo login:{" "}
            <span className="font-semibold">
              {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
            </span>
          </button>

        </div>
      </div>
    </main>
  );
}

export default Login;
