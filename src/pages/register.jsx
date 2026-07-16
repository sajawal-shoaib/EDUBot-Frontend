import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  Rocket,
  CheckCircle2,
  MessageSquare,
  Brain,
  TrendingUp,
} from "lucide-react";

import Button from "../ui/button";
import { useAuth } from "../hooks/use-auth";
import { ROUTES } from "../constants/routes";
import { cn } from "../utils/cn";

const PERKS = [
  { icon: MessageSquare, text: "AI study chat available any time" },
  { icon: Brain, text: "Auto-generated notes, quizzes & flashcards" },
  { icon: TrendingUp, text: "Progress tracking that keeps you motivated" },
];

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

function getPasswordStrength(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

const STRENGTH_META = [
  { label: "Very weak", color: "bg-red-400" },
  { label: "Weak", color: "bg-orange-400" },
  { label: "Fair", color: "bg-amber-400" },
  { label: "Good", color: "bg-emerald-400" },
  { label: "Strong", color: "bg-emerald-600" },
];

function PasswordField({ label, name, value, onChange, placeholder, error, show, onToggleShow }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      <div
        className={cn(
          "flex items-center rounded-xl border px-4 transition",
          error
            ? "border-red-300 focus-within:border-red-400"
            : "border-slate-200 focus-within:border-indigo-400"
        )}
      >
        <Lock className="text-slate-400" size={18} />
        <input
          id={name}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
        />
        <button
          type="button"
          onClick={onToggleShow}
          className="text-slate-400 hover:text-slate-600"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);
  const strengthMeta = STRENGTH_META[strength];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = "Passwords don't match.";
    }
    if (!agreedToTerms) {
      nextErrors.terms = "You must agree to the terms to continue.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setFormError(err.message || "Unable to create your account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">

      <div className="flex flex-col items-center justify-center bg-white px-6 py-12 sm:px-10 lg:border-r lg:border-slate-100">
        <div className="w-full max-w-md">

          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <GraduationCap size={20} />
            </div>
            <span className="text-xl font-bold text-slate-900">EDUBot</span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Create your account
          </h2>
          <p className="mt-2 text-slate-500">
            Start learning smarter with EDUBot today.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>
              <div
                className={cn(
                  "flex items-center rounded-xl border px-4 transition",
                  errors.name
                    ? "border-red-300 focus-within:border-red-400"
                    : "border-slate-200 focus-within:border-indigo-400"
                )}
              >
                <User className="text-slate-400" size={18} />
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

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
              <PasswordField
                label="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password"
                error={errors.password}
                show={showPassword}
                onToggleShow={() => setShowPassword((v) => !v)}
              />

              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "h-1.5 flex-1 rounded-full bg-slate-100",
                          i < strength && strengthMeta.color
                        )}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">
                    Password strength: <span className="font-medium">{strengthMeta.label}</span>
                  </p>
                </div>
              )}
            </div>

            <PasswordField
              label="Confirm Password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              error={errors.confirmPassword}
              show={showConfirmPassword}
              onToggleShow={() => setShowConfirmPassword((v) => !v)}
            />

            <div>
              <label className="flex items-start gap-2.5 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-slate-300 accent-indigo-600"
                />
                <span>
                  I agree to the{" "}
                  <a href="#" className="font-medium text-indigo-600 hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-medium text-indigo-600 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1.5 text-sm text-red-600">{errors.terms}</p>
              )}
            </div>

            {formError && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </p>
            )}

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Create Account
            </Button>
          </form>

          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="px-4 text-xs uppercase tracking-wide text-slate-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to={ROUTES.LOGIN}
              className="font-semibold text-indigo-600 hover:underline"
            >
              Sign In
            </Link>
          </p>

        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-to-bl from-violet-600 via-purple-700 to-indigo-800 lg:flex lg:flex-col lg:justify-between lg:p-12">

        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-fuchsia-300/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <GraduationCap className="text-white" size={22} />
          </div>
          <span className="text-xl font-bold text-white">EDUBot</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
            Start Learning Smarter
          </h1>
          <p className="mt-3 max-w-sm text-violet-100">
            Create your free account and get your own AI study companion in
            under a minute.
          </p>

          <div className="relative mx-auto mt-10 flex h-56 w-56 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm" />
            <div className="absolute inset-6 rounded-full border border-white/20" />

            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-white/90 shadow-2xl">
              <Rocket className="text-violet-600" size={48} />
            </div>

            <div className="absolute -left-2 top-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400 shadow-xl">
              <CheckCircle2 className="text-white" size={22} />
            </div>

            <div className="absolute -right-4 bottom-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl">
              <TrendingUp className="text-violet-600" size={24} />
            </div>
          </div>

          <ul className="mt-10 space-y-3">
            {PERKS.map((perk) => (
              <li key={perk.text} className="flex items-center gap-3 text-sm text-violet-50">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/15">
                  <perk.icon size={15} />
                </div>
                {perk.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-sm text-violet-100">
          Free forever plan — no credit card required.
        </p>
      </div>

    </main>
  );
}

export default Register;
