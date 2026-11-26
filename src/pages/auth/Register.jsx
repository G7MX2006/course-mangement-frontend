import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowRight, GraduationCap, Lock, Mail, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { PageTransition } from "../../components/common/Motion";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    secondName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created successfully");
      navigate("/student/dashboard");
    } catch (err) {
      toast.error(err.message || "Registration failed");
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
            <span className="text-sm font-semibold text-accent-text">Start Free</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-text">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-accent-text hover:underline">
              Log in
            </Link>
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                label="First name"
                name="firstName"
                icon={User}
                placeholder="John"
                required
                minLength={2}
                value={form.firstName}
                onChange={onChange}
              />
              <Input
                label="Last name"
                name="secondName"
                icon={User}
                placeholder="Doe"
                required
                minLength={2}
                value={form.secondName}
                onChange={onChange}
              />
            </div>
            <Input
              label="Email address"
              name="email"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              required
              value={form.email}
              onChange={onChange}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              required
              minLength={8}
              value={form.password}
              onChange={onChange}
              placeholder="8+ chars, upper, lower, number, special"
            />
            <p className="rounded-xl border border-border bg-bg-secondary px-3 py-2 text-xs text-text-secondary">
              Password must include uppercase, lowercase, number, and a special character (@$!%*?&).
            </p>
            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Create free account <ArrowRight size={16} />
            </Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
