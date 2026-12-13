import { AuthForm } from "../components/auth-form";

export const metadata = { title: "Create account · Market Replay Lab" };

export default function Page() {
  return <AuthForm mode="register" />;
}
