import { useState } from "react";
import { loginUser } from "../api/auth";
import LoginForm from "../components/LoginForm";
import RoleMessage from "../components/RoleMessage";

export default function LoginPage({ setMessage }) {
  const [role, setRole] = useState("");

  async function handleLogin(formData) {
    try {
      const data = await loginUser(formData);
      setRole(data.user.role);
      setMessage(data.message);
    } catch (error) {
      setRole("");
      setMessage(error.response?.data?.message ?? "Login failed.");
    }
  }

  return (
    <>
      <LoginForm onSubmit={handleLogin} />
      <RoleMessage role={role} />
    </>
  );
}
