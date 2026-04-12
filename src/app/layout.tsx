import Navbar from "@/components/Navbar"
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body>
        <Navbar />

        <button >Login</button>

        <main className="p-6">
          {children}
        </main>

        <footer className="p-4 bg-gray-200 text-center">
          © 2026 My Store
        </footer>
      </body>
    </html>
  );
}