import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | HiveRift",
  description: "Internal admin login portal for HiveRift.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
