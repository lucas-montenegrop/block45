import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

export default function App() {
  const [page, setPage] = useState("login");
  const [message, setMessage] = useState("");

  return (
    <main className="app-shell">
      <header className="hero">
        <h1>Login App</h1>
        <p>Admin and customer authentication with React, Express, and MongoDB.</p>
      </header>

      <nav className="nav-tabs">
        <button type="button" onClick={() => setPage("login")}>
          Login
        </button>
        <button type="button" onClick={() => setPage("signup")}>
          Sign Up
        </button>
      </nav>

      {page === "login" ? (
        <LoginPage setMessage={setMessage} />
      ) : (
        <SignupPage setMessage={setMessage} />
      )}

      {message ? <p className="status-message">{message}</p> : null}
    </main>
  );
}
