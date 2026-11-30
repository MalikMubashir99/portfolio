import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", axes: ["opsz", "wdth"] });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--f-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata: Metadata = {
  title: "Mubashir Idrees – Full Stack Developer",
  description: "Full stack developer in Karachi building web apps with React, Next.js, Node.js, Laravel and ASP.NET Core.",
  keywords: ["full stack developer Karachi", "Next.js developer", "React developer", "Node.js developer", "Laravel developer", "ASP.NET Core developer", "PostgreSQL Prisma", "hire full stack developer Pakistan", "freelance web developer"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
