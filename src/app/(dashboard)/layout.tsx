import DashboardHeader from "@/components/layouts/DashboardHeader";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen">
      <DashboardHeader>
        {children}
      </DashboardHeader>
    </main>
  )
}
