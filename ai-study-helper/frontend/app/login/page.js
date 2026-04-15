import { redirect } from "next/navigation";

/** Old URL — login lives at `/`. */
export default function LoginPage() {
  redirect("/");
}
