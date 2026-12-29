import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | HiveRift",
  description: "Internal admin dashboard for HiveRift.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
