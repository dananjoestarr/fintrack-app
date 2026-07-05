"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AddWishlistDialog } from "@/components/add-wishlist-dialog";
import { TopUpWishlistDialog } from "@/components/topup-wishlist-dialog";
import { Wishlist } from "@/types";
import { supabase } from "@/lib/supabase";
import { Target, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageWrapper, AnimatedItem } from "@/components/AnimatedWrapper";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";

function AnimatedProgress({ value, isAchieved }: { value: number; isAchieved: boolean }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <Progress 
      value={progress} 
      className={cn(
        "[&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-black/5 [&_[data-slot=progress-track]]:rounded-full",
        "[&_[data-slot=progress-indicator]]:h-1.5 [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:transition-all [&_[data-slot=progress-indicator]]:duration-1000 [&_[data-slot=progress-indicator]]:ease-out",
        isAchieved ? "[&_[data-slot=progress-indicator]]:bg-green-500" : "[&_[data-slot=progress-indicator]]:bg-[#007AFF]"
      )} 
    />
  );
}

export default function TabunganPage() {
  const [wishlists, setWishlists] = useState<Wishlist[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWishlists = useCallback(async () => {
    setIsLoading(true);
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("wishlists")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Gagal memuat data tabungan");
    } else {
      setWishlists(data || []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchWishlists();
  }, [fetchWishlists]);

  const handleAddWishlist = async (newWishlist: Omit<Wishlist, "id" | "user_id" | "created_at" | "saved_amount" | "status">): Promise<boolean> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Sesi telah habis, silakan login kembali.");
      return false;
    }

    const { error } = await supabase
      .from("wishlists")
      .insert([
        {
          ...newWishlist,
          user_id: session.user.id,
          saved_amount: 0,
          status: 'ONGOING'
        }
      ]);

    if (error) {
      toast.error("Gagal menyimpan data: " + error.message);
      return false;
    } else {
      await fetchWishlists();
      return true;
    }
  };

  const handleTopUp = async (id: string, amount: number) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    // Cari data saat ini
    const current = wishlists.find(w => w.id === id);
    if (!current) return;

    const newSavedAmount = Number(current.saved_amount) + amount;
    const newStatus = newSavedAmount >= Number(current.target_amount) ? 'ACHIEVED' : 'ONGOING';

    const { error } = await supabase
      .from("wishlists")
      .update({ 
        saved_amount: newSavedAmount,
        status: newStatus 
      })
      .eq("id", id)
      .eq("user_id", session.user.id);

    if (error) {
      alert("Gagal menabung: " + error.message);
      return;
    } else {
      fetchWishlists();
    }
  };

  return (
    <PageWrapper className="space-y-10">
      <AnimatedItem className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Tabungan</h1>
          <p className="text-zinc-500 mt-2">Kelola dan pantau target menabung Anda.</p>
        </div>
        <AddWishlistDialog onAddWishlist={handleAddWishlist} />
      </AnimatedItem>

      <AnimatedItem className="mt-10">
        {isLoading ? (
          <p className="text-zinc-500">Memuat data dari database...</p>
        ) : wishlists.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {wishlists.map((wishlist) => {
                const target = Number(wishlist.target_amount);
                const saved = Number(wishlist.saved_amount);
                let progressPercentage = (saved / target) * 100;
                if (progressPercentage > 100) progressPercentage = 100;
                
                const remaining = target - saved;
                const isAchieved = wishlist.status === 'ACHIEVED' || saved >= target;

                return (
                  <motion.div
                    key={wishlist.id}
                    layout
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl overflow-hidden flex flex-col h-full">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <CardTitle className="text-lg font-bold text-zinc-900 leading-tight">
                              {wishlist.target_name}
                            </CardTitle>
                            <p className="text-xs text-zinc-400 mt-1">
                              Tenggat: {wishlist.target_date || '-'}
                            </p>
                          </div>
                          <div className={cn(
                            "p-2 rounded-full shrink-0",
                            isAchieved ? "bg-emerald-50 text-emerald-500" : "bg-sky-50 text-sky-500"
                          )}>
                            {isAchieved ? <CheckCircle2 className="h-5 w-5" /> : <Target className="h-5 w-5" />}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 pb-4">
                        <div className="mt-4">
                          <div className="flex flex-col xl:flex-row xl:justify-between text-sm font-medium mb-2 gap-1 xl:gap-0">
                            <span className="text-zinc-900">Rp {saved.toLocaleString('id-ID')}</span>
                            <span className="text-zinc-400">Target: Rp {target.toLocaleString('id-ID')}</span>
                          </div>
                          <AnimatedProgress 
                            value={progressPercentage} 
                            isAchieved={isAchieved} 
                          />
                          <div className="mt-3 text-sm text-zinc-500">
                            {isAchieved ? (
                              <span className="text-emerald-600 font-medium">Target tercapai! 🎉</span>
                            ) : (
                              <span>Kurang <strong className="text-zinc-700">Rp {remaining.toLocaleString('id-ID')}</strong> lagi</span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                      {!isAchieved && (
                        <CardFooter className="bg-zinc-50/50 border-t border-zinc-100 p-4 mt-auto justify-end">
                          <TopUpWishlistDialog 
                            wishlistId={wishlist.id} 
                            wishlistName={wishlist.target_name} 
                            onTopUp={handleTopUp} 
                          />
                        </CardFooter>
                      )}
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-12 text-center bg-white border border-zinc-100 rounded-[2rem] border-dashed">
            <Target className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-zinc-900">Belum Ada Target</h3>
            <p className="text-zinc-500 mt-2 max-w-sm mx-auto">Anda belum memiliki target tabungan. Mulai buat target baru dan sisihkan uang Anda secara rutin.</p>
          </div>
        )}
      </AnimatedItem>
    </PageWrapper>
  );
}
