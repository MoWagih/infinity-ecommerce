import Navbar from "@/components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <button className="...">Login</button>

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