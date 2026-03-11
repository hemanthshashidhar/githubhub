import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "GitHubHub - Discover Amazing Repos",
  description: "Find and explore trending GitHub repositories by community",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 min-h-screen`}>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-gray-800 mt-20 py-8 text-center text-gray-600 text-sm">
          Built with ❤️ using GitHub API · GitHubHub
        </footer>
      </body>
    </html>
  );
}
