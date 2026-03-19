import { signupUser } from "../api/auth";
import SignupForm from "../components/SignupForm";

export default function SignupPage({ setMessage }) {
  async function handleSignup(formData) {
    try {
      const data = await signupUser(formData);
      setMessage(data.message);
    } catch (error) {
      setMessage(error.response?.data?.message ?? "Sign up failed.");
    }
  }

  return <SignupForm onSubmit={handleSignup} />;
}
