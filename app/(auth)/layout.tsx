import { PublicNavbar } from "@/components/public-navbar";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto">
        <PublicNavbar />
        {children}
      </div>
    </div>
  );
}
