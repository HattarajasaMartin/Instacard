import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import {
  UserIcon,
  MailIcon,
  LockIcon,
  EyeOffIcon,
  ArrowRightIcon,
} from "../../components/Icons";

const inputClass =
  "w-full rounded-xl border border-[#c8c1d8] bg-white py-3 pl-11 pr-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40";

const Register: React.FC = () => {
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/welcome");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[520px] items-center py-2 sm:min-h-[calc(100vh-4rem)]">
      <div className="relative w-full overflow-hidden rounded-2xl border border-[#d7d0e7] bg-white px-6 pb-8 pt-7 shadow-[0_18px_40px_rgba(64,28,125,0.08)] sm:px-8">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5e1fc6] via-[#3648b7] to-[#0f9f7e]" />

        <Logo className="mb-6" />

        <h1 className="text-center text-3xl font-bold tracking-tight text-[#101b3b] sm:text-4xl">
          Create an Account
        </h1>
        <p className="mt-2 text-center text-base text-[#4f4a59]">
          Join InstaCard to elevate your presence.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleRegister}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Full Name
            </label>
            <div className="relative">
              <UserIcon />
              <input type="text" placeholder="Jane Doe" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Email Address
            </label>
            <div className="relative">
              <MailIcon />
              <input type="email" placeholder="jane@example.com" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Password
            </label>
            <div className="relative">
              <LockIcon />
              <input type="password" placeholder="********" className={inputClass} />
              <EyeOffIcon />
            </div>
            <p className="mt-2 text-xs text-[#625d70]">
              Must be at least 8 characters long.
            </p>
          </div>

          <button
            type="submit"
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-[#4a149d] text-base font-semibold text-white shadow-[0_8px_20px_rgba(74,20,157,0.28)] transition hover:bg-[#3e1087]">
            Register
            <ArrowRightIcon />
          </button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#dbd5e8]" />
          <span className="text-xs tracking-[0.22em] text-[#7a7487]">OR</span>
          <div className="h-px flex-1 bg-[#dbd5e8]" />
        </div>

        <p className="text-center text-base text-[#2d2d38]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#2f1887] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
