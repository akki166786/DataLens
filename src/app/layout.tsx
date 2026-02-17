import type { Metadata } from "next";
import { Bell, Search } from "lucide-react";
import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export const metadata: Metadata = {
  title: "DataLens - Data Analytics Dashboard",
  description: "Senior Frontend Engineering Showcase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-background font-sans text-foreground">
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="bg-gradient-to-b from-background via-background to-muted/20">
            <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border/50 bg-background/90 px-4 backdrop-blur">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-1 h-4" />
              <h1 className="hidden text-sm font-semibold text-muted-foreground sm:block">DataLens Intelligence Suite</h1>
              <div className="ml-auto flex items-center gap-2">
                <div className="hidden w-56 md:block">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2 top-2.5 size-4 text-muted-foreground" />
                    <Input className="pl-8" placeholder="Search dashboards..." />
                  </div>
                </div>
                <button className="rounded-md border border-border/60 bg-card p-2 text-muted-foreground transition-colors hover:bg-muted hover:border-muted-foreground/30 hover:text-foreground" type="button" aria-label="Notifications">
                  <Bell className="size-4" />
                </button>
              </div>
            </header>
            <main className="flex flex-1 flex-col gap-5 p-4 lg:p-6">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
