import { AppSidebar } from "@/components/app-sidebar";
import React from "react";
import { auth } from "@/auth";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import ContextMain from "@/contexts/context";
import Provider from "@/components/Provider";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import { redirect } from "next/navigation";
import Ultheader from "@/components/Ultheader";
import { db } from "@/db/connect";
import { Role } from "@/generated/prisma/enums";
import AuthProvider from "@/provider/AuthProvider";
// import ".globals.css";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  console.log(session);
  if (!session) redirect("/login");

  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const category = await db.category.findMany();
  const upgradeCategory = category.map((item) => ({
    title: item.name,
    url: `${BASE_URL}/dashboard/category/${item.name}`,
  }));

  return (
    <html lang="en">
      <body className={`  overflow-x-hidden`}>
        <AuthProvider>
          <SidebarProvider>
            <AppSidebar category={upgradeCategory} role={session.user.role} />

            {/* <AppSidebar /> */}
            <SidebarInset>
              <ContextMain>
                <Provider>
                  <NextTopLoader showSpinner={false} color="#E63956" />
                  <Ultheader />
                  {children}
                </Provider>
              </ContextMain>
            </SidebarInset>
          </SidebarProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
