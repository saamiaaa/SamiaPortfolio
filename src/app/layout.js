import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Samia's Portfolio",
  description: "macOS-inspired frontend portfolio showcasing CSE projects, skills, and experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#f8f3ee] text-[#2c2827] selection:bg-[#f4d6d9]">
        {children}
      </body>
    </html>
  );
}