import Navbar from "@/companets/Navbar";
import Footer from "@/companets/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
