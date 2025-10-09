"use client";

import Sidebar from "./Sidebar";
import DashboardHeader from "../DashboardHeader";
import { useSession } from "next-auth/react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();

  const userName = session?.user?.name || "User";
  const lastLogin = new Date().toLocaleString(); // you can later replace this with stored last login time

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader userName={userName} lastLogin={lastLogin} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
