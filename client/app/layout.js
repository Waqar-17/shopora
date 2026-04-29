import { Inter } from "next/font/google";
import "./globals.css";
import ReduxProvider from "../redux/ReduxProvider";
import Navbar from "../components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shopora | Modern E-Commerce",
  description: "Find the best products at the best prices on Shopora.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ReduxProvider>
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="bg-white border-t py-6 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Shopora. All rights reserved.</p>
          </footer>
        </ReduxProvider>
      </body>
    </html>
  );
}
