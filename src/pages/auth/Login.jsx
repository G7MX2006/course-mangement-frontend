import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowRight, GraduationCap, Lock, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { PageTransition } from "../../components/common/Motion";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success("Logged in successfully");
      const from = location.state?.from?.pathname;
      if (from) navigate(from, { replace: true });
      else if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "instructor") navigate("/instructor/dashboard");
      else navigate("/student/dashboard");
    } catch (err) {
      toast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="relative flex min-h-[calc(100vh-140px)] items-center justify-center overflow-hidden px-4 py-14">
        <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.16)_0%,transparent_70%)] blur-2xl" />

        <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-2xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/35 bg-[#10B981]/15 text-accent-text">
              <GraduationCap size={18} />
            </span>
            <span className="text-sm font-semibold text-accent-text">Welcome Back</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-text">
            Log in to LearnHub
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            New here?{" "}
            <Link to="/register" className="font-semibold text-accent-text hover:underline">
              Create a free account
            </Link>
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <Input
              label="Email address"
              name="email"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              required
              value={form.email}
              onChange={onChange}
              autoComplete="email"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              placeholder="••••••••"
              required
              value={form.password}
              onChange={onChange}
              autoComplete="current-password"
            />
            <Button type="submit" size="lg" className="mt-2 w-full" loading={loading}>
              Log in <ArrowRight size={16} />
            </Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
