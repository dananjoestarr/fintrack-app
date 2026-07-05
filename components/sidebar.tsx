"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, PiggyBank, ReceiptText, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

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
    <div className="hidden md:flex w-72 bg-zinc-50 border-r border-zinc-200/60 h-full flex-col p-6 space-y-8">
      <div className="text-2xl font-bold tracking-tight text-zinc-900 px-4">
        FinTrack
      </div>
      
      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href}
              href={item.href} 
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

      <div className="pt-6 border-t border-zinc-200/60">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/50 font-medium transition-colors"
        >
          <LogOut className="w-5 h-5 text-zinc-400" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}
