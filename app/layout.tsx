import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Wedding Invitation | Save the Date",
  description: "A beautiful digital wedding invitation."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
