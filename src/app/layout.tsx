import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Yours Wisely | Personalized Home Tuition for Classes 6-12",
  description:
    "India's premium student success platform. One-to-one personalized home tuition with verified tutors, concept-focused teaching, regular assessments, and weekly parent updates for students in Classes 6-12.",
  keywords: [
    "home tuition",
    "personalized tutoring",
    "CBSE tuition",
    "class 6-12 tuition",
    "private tutor",
    "academic mentorship",
    "India education",
    "student success platform",
  ],
  openGraph: {
    title: "Yours Wisely | Personalized Home Tuition",
    description:
      "Book a free academic assessment. One-to-one personalized learning with verified tutors for Classes 6-12.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-black text-dark-charcoal antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
