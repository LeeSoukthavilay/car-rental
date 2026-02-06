import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin-sidebar";

export const metadata: Metadata = {
  title: "Admin Dashboard - DriveX",
  description: "Back-office management for DriveX.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen w-full">
       <AdminSidebar />
       <main className="flex-1 overflow-auto bg-muted/10 p-6 lg:p-8">
         {children}
       </main>
    </div>
  );
}
