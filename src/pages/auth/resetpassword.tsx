import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import { EyeIcon, CheckCircleIcon } from "../../components/Icons";

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();

  const handleResetPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[520px] items-center py-2 sm:min-h-[calc(100vh-4rem)]">
      <div className="relative overflow-hidden rounded-2xl border border-[#d7d0e7] bg-white px-6 pb-8 pt-7 shadow-[0_18px_40px_rgba(64,28,125,0.08)] sm:px-8">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5e1fc6] via-[#3648b7] to-[#0f9f7e]" />

        <Logo className="mb-6" />

        <h1 className="text-center text-3xl font-bold tracking-tight text-[#101b3b]">
          Reset Password
        </h1>
        <p className="mt-2 text-center text-base leading-relaxed text-[#4f4a59]">
          Create a new, strong password to secure your account.
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleResetPassword}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              New Password
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="********"
                className="w-full rounded-xl border border-[#c8c1d8] bg-white py-3 pl-4 pr-11 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
              />
              <EyeIcon />
            </div>
          </div>

          <div className="rounded-xl border border-[#d8d2e8] bg-[#f5f3fb] p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1b1a24]">Password Strength</span>
              <span className="text-xs font-bold tracking-[0.16em] text-emerald-700">
                GOOD
              </span>
            </div>
            <div className="mb-3 flex gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-emerald-700" />
              <div className="h-1.5 flex-1 rounded-full bg-emerald-700" />
              <div className="h-1.5 flex-1 rounded-full bg-emerald-700" />
              <div className="h-1.5 flex-1 rounded-full bg-[#d8d2e8]" />
            </div>
            <ul className="space-y-1.5 text-xs text-[#4f4a59]">
              <li className="flex items-center gap-2 text-emerald-700">
                <CheckCircleIcon /> At least 8 characters
              </li>
              <li className="flex items-center gap-2 text-emerald-700">
                <CheckCircleIcon /> Uppercase & lowercase letters
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block h-3.5 w-3.5 rounded-full border border-[#7f788f]" />
                Include a number or symbol
              </li>
            </ul>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-xl border border-[#c8c1d8] bg-white py-3 px-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
            />
          </div>

          <button
            type="submit"
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-[#4a149d] text-base font-semibold text-white shadow-[0_8px_20px_rgba(74,20,157,0.28)] transition hover:bg-[#3e1087]">
            Reset Password
          </button>
        </form>

        <p className="mt-7 text-center">
          <Link to="/login" className="text-base font-medium text-[#2f1887] hover:underline">
            Return to Log In
          </Link>
        </p>
      </div>
    </section>
  );
};

export default ResetPassword;
