import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Blessing | Jesil's Baby Shower",
  description: "Join Niraj and Jesil to celebrate a little blessing on February 14, 2027.",
  themeColor: "#f7f1e5"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
