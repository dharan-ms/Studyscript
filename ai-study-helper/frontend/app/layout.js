import "./globals.css";
import { SITE_NAME } from "../lib/site";

export const metadata = {
  title: SITE_NAME,
  description: "Upload notes, get summaries, quizzes, flashcards, and chat"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
