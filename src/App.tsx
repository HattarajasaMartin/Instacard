import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout & Pages
import AuthLayout from "./components/layouts/authLayout";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import ForgotPassword from "./pages/auth/forgotpassword";
import ResetPassword from "./pages/auth/resetpassword";
import Welcome from "./pages/welcome";
import AddLink from "./pages/addlink";
import Dashboard from "./pages/dashboard";
import Preview from "./pages/preview";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-link" element={<AddLink />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/:username" element={<Preview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
