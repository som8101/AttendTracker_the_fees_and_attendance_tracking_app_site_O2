import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AttendTracker — Run Your Coaching Center Digitally",
  description:
    "Manage attendance, fees, timetables, and extra classes from one powerful app. Built for coaching centers, tutors, and educational institutes.",
  keywords: [
    "coaching center management",
    "attendance app",
    "fee management",
    "tuition management",
    "student attendance",
    "coaching app",
    "institute management",
    "AttendTracker",
  ],
  openGraph: {
    title: "AttendTracker — Run Your Coaching Center Digitally",
    description:
      "Manage attendance, fees, timetables, and extra classes from one powerful app.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "AttendTracker — Run Your Coaching Center Digitally",
    description:
      "Manage attendance, fees, timetables, and extra classes from one powerful app.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
