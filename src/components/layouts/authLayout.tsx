import React from "react";
import { Outlet, useLocation } from "react-router-dom";

const AuthLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isDashboardPage = pathname === "/dashboard";

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_100%,#dcf5f0,transparent_35%),radial-gradient(circle_at_10%_10%,#f2ecff,transparent_40%)] bg-[#f3f1f9] px-4 py-6 sm:px-6 sm:py-8">
      <div className={isDashboardPage ? "w-full max-w-none" : "mx-auto w-full max-w-[980px]"}>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
