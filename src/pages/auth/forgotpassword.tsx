import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import { MailIcon, ArrowRightIcon } from "../../components/Icons";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  const handleResetRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/reset-password");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[520px] items-center py-2 sm:min-h-[calc(100vh-4rem)]">
      <div className="relative overflow-hidden rounded-2xl border border-[#d7d0e7] bg-white px-6 pb-8 pt-7 shadow-[0_18px_40px_rgba(64,28,125,0.08)] sm:px-8">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5e1fc6] via-[#3648b7] to-[#0f9f7e]" />

        <Logo className="mb-6" />

        <h1 className="text-center text-3xl font-bold tracking-tight text-[#101b3b]">
          Forgot Password
        </h1>
        <p className="mt-2 text-center text-base leading-relaxed text-[#4f4a59]">
          Enter your email address and we&apos;ll send you a link to reset your
          password.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleResetRequest}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Email Address
            </label>
            <div className="relative">
              <MailIcon />
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full rounded-xl border border-[#c8c1d8] bg-white py-3 pl-11 pr-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center rounded-xl bg-[#4a149d] text-base font-semibold text-white shadow-[0_8px_20px_rgba(74,20,157,0.28)] transition hover:bg-[#3e1087]">
            Send Reset Link
            <ArrowRightIcon />
          </button>
        </form>

        <div className="mt-7 text-center">
          <Link to="/login" className="text-base font-medium text-[#2f1887] hover:underline">
            Back to Login
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;
