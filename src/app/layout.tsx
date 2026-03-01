import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Menu, X, ChefHat } from "lucide-react";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "SplitPlate",
  description: "Dual-profile meal planner that synchronizes conflicting dietary needs into one harmonious grocery list and cooking schedule",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sora.variable}>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased">
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A]">
                  <ChefHat className="h-5 w-5 text-[#38BDF8]" />
                </div>
                <span className="text-xl font-bold text-[#0F172A] tracking-tight">SplitPlate</span>
              </div>

              <nav className="hidden md:flex items-center gap-8">
                <a 
                  href="/" 
                  className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                >
                  Home
                </a>
                <a 
                  href="/dashboard" 
                  className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                >
                  Dashboard
                </a>
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <a 
                  href="/auth" 
                  className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                >
                  Login
                </a>
                <a 
                  href="/auth" 
                  className="rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-all shadow-sm hover:shadow-md"
                >
                  Get Started
                </a>
              </div>

              <div className="md:hidden">
                <input type="checkbox" id="menu-toggle" className="peer sr-only" />
                <label 
                  htmlFor="menu-toggle" 
                  className="block cursor-pointer p-2 text-slate-600 hover:text-[#0F172A] transition-colors"
                >
                  <Menu className="h-6 w-6 peer-checked:hidden" />
                  <X className="h-6 w-6 hidden peer-checked:block" />
                </label>
                
                <div className="fixed inset-x-0 top-16 z-50 hidden flex-col border-b border-slate-200 bg-white p-4 shadow-lg peer-checked:flex md:hidden">
                  <nav className="flex flex-col gap-1">
                    <a 
                      href="/" 
                      className="rounded-lg px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                    >
                      Home
                    </a>
                    <a 
                      href="/dashboard" 
                      className="rounded-lg px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                    >
                      Dashboard
                    </a>
                    <hr className="my-2 border-slate-200" />
                    <a 
                      href="/auth" 
                      className="rounded-lg px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                    >
                      Login
                    </a>
                    <a 
                      href="/auth" 
                      className="mt-2 rounded-full bg-[#0F172A] px-4 py-3 text-center text-base font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      Get Started
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </body>
    </html>
  );
}