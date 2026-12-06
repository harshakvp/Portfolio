import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harshak V P | Electrical & Electronics Engineering Portfolio",
  description:
    "Engineering portfolio of Harshak V P — power electronics, electrical drives, embedded systems, PCB design and industrial electrical engineering.",
  keywords: [
    "Harshak V P",
    "Electrical and Electronics Engineering",
    "Power Electronics",
    "DC-DC Converters",
    "Electrical Drives",
    "STM32",
    "Embedded Systems",
    "PCB Design",
  ],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Harshak V P | Electrical Engineering Portfolio",
    description: "Projects and practical engineering work across power electronics, electrical drives and embedded systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
