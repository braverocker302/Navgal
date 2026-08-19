import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Navgal Aerospace | Mission Admin Console",
  description: "Secure Content Management & Flight Operations Administration",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#05070B] text-[#F2F5F7] antialiased selection:bg-[#D6A84F]/30 selection:text-[#F2F5F7]">
      {children}
    </div>
  );
}
