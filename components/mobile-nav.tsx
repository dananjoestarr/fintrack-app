"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, PiggyBank, ReceiptText, LogOut, Menu } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function MobileNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Tabungan', href: '/tabungan', icon: PiggyBank },
    { name: 'Utang Piutang', href: '/utang', icon: ReceiptText },
  ];

  return (
    <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-zinc-200/60 shadow-sm w-full sticky top-0 z-50">
      <div className="text-xl font-bold tracking-tight text-zinc-900">
        FinTrack
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<button className="p-2 -mr-2 text-zinc-600 hover:bg-zinc-100 rounded-lg" />}>
          <Menu className="w-6 h-6" />
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0 bg-zinc-50 border-r border-zinc-200/60">
          <SheetHeader className="p-6 text-left border-b border-zinc-200/60 sr-only">
            <SheetTitle>Navigasi FinTrack</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col h-full pt-6">
            <div className="text-2xl font-bold tracking-tight text-zinc-900 px-10 mb-8">
              FinTrack
            </div>
            
            <nav className="flex-1 space-y-1.5 px-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href}
                    href={item.href} 
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium transition-all duration-200",
                      isActive 
                        ? "bg-white text-zinc-900 shadow-sm border border-zinc-200/60" 
                        : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/50"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", isActive ? "text-zinc-900" : "text-zinc-400")} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-6 border-t border-zinc-200/60 mt-auto">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/50 font-medium transition-colors"
              >
                <LogOut className="w-5 h-5 text-zinc-400" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
