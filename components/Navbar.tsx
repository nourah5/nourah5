"use client";

import Link from "next/link";
import { Search, User, Menu, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <nav className="border-b border-card-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Fingerprint className="h-8 w-8 text-secondary" />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white leading-none">
              BASMAH
            </span>
            <span className="text-[10px] text-gray-400 tracking-widest uppercase">
              VideoAI Blue
            </span>
          </div>
        </Link>

        {/* Search Bar (Hidden on mobile) */}
        <div className="hidden md:flex items-center bg-card-bg border border-card-border rounded-full px-4 py-2 w-96">
          <Search className="h-4 w-4 text-gray-400 ml-2" />
          <input
            type="text"
            placeholder="بحث..."
            className="bg-transparent border-none outline-none text-sm w-full text-right placeholder:text-right"
          />
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link href="/studio" className="hover:text-primary transition-colors text-primary">
            المنصة
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            استوديو
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            المشاريع
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            تحليلات
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            الشخصي
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
