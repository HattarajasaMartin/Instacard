import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import { MailIcon, LockIcon, ArrowRightIcon } from "../../components/Icons";

const inputClass =
  "w-full rounded-xl border border-[#c8c1d8] bg-white py-3 pl-11 pr-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/welcome");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[520px] items-center py-2 sm:min-h-[calc(100vh-4rem)]">
      <div className="relative w-full overflow-hidden rounded-2xl border border-[#d7d0e7] bg-white px-6 pb-8 pt-7 shadow-[0_18px_40px_rgba(64,28,125,0.08)] sm:px-8">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5e1fc6] via-[#3648b7] to-[#0f9f7e]" />

        <Logo className="mb-6" />

        <h1 className="text-center text-3xl font-bold tracking-tight text-[#101b3b] sm:text-4xl">
          Welcome Back
        </h1>
        <p className="mt-2 text-center text-base text-[#4f4a59]">
          Please enter your details to sign in.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Email Address
            </label>
            <div className="relative">
              <MailIcon />
              <input type="email" placeholder="name@company.com" className={inputClass} />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className="block text-sm font-semibold text-[#1b1a24]">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#2f1887] hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <LockIcon />
              <input type="password" placeholder="********" className={inputClass} />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-[#4a149d] text-base font-semibold text-white shadow-[0_8px_20px_rgba(74,20,157,0.28)] transition hover:bg-[#3e1087]">
            Sign In
            <ArrowRightIcon />
          </button>
        </form>

        <p className="mt-7 text-center text-base text-[#2d2d38]">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-[#2f1887] hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
