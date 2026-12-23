import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Shubham & Nitu | A Royal Wedding Invitation",
  description: "A beautiful invitation to celebrate the wedding of Shubham and Nitu."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
