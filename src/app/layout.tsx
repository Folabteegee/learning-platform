import "./globals.css";
import Navbar from "@/components/navbar";

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full w-full">
      <body
        style={{
          backgroundImage: "url('/images/learn2.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          
        }}
        className="min-h-screen w-full relative m-0 p-0 overflow-x-hidden"
      >
        {/* Page Content with padding for mobile navbar */}
        <main className="relative flex-1 pb-16 lg:pb-0">{children}</main>

        {/* Desktop Navbar (floating right) */}
        <div className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-50">
          <Navbar />
        </div>

        {/* Mobile Navbar (fixed bottom) - rendered here instead of in Navbar component */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
          <Navbar />
        </div>
      </body>
    </html>
  );
}