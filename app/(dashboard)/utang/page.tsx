"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddDebtDialog } from "@/components/add-debt-dialog";
import { Debt } from "@/types";
import { supabase } from "@/lib/supabase";
import { HandCoins, Users, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageWrapper, AnimatedItem } from "@/components/AnimatedWrapper";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function UtangPage() {
  const [debts, setDebts] = useState<Debt[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDebts = useCallback(async () => {
    setIsLoading(true);
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("debts")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Gagal memuat data utang/piutang");
    } else {
      setDebts(data || []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchDebts();
  }, [fetchDebts]);

  const handleAddDebt = async (newDebt: Omit<Debt, "id" | "user_id" | "created_at" | "status">): Promise<boolean> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Sesi telah habis, silakan login kembali.");
      return false;
    }

    const { error: debtError } = await supabase
      .from("debts")
      .insert([
        {
          ...newDebt,
          user_id: session.user.id,
          status: 'UNPAID'
        }
      ]);

    if (debtError) {
      toast.error("Gagal menyimpan data: " + debtError.message);
      return false;
    } 

    const transactionType = newDebt.type === 'PAYABLE' ? 'INCOME' : 'EXPENSE';
    const transactionNote = newDebt.type === 'PAYABLE' 
      ? `Terima pinjaman dari ${newDebt.person_name}` 
      : `Memberikan pinjaman ke ${newDebt.person_name}`;
    
    const todayDate = new Date().toISOString().split('T')[0];

    const { error: txError } = await supabase
      .from("transactions")
      .insert([
        {
          user_id: session.user.id,
          type: transactionType,
          category: 'Utang/Piutang',
          amount: newDebt.amount,
          note: transactionNote,
          transaction_date: todayDate
        }
      ]);

    if (txError) {
      toast.error("Utang tersimpan, namun gagal menyinkronkan dengan saldo.");
    }

    await fetchDebts();
    return true;
  };

  const handleMarkAsPaid = async (id: string, debtType: string, personName: string, amount: number) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { error: debtError } = await supabase
      .from("debts")
      .update({ status: 'PAID' })
      .eq("id", id)
      .eq("user_id", session.user.id);

    if (debtError) {
      alert("Gagal mengupdate data: " + debtError.message);
      return;
    }

    const transactionType = debtType === 'PAYABLE' ? 'EXPENSE' : 'INCOME';
    const transactionNote = debtType === 'PAYABLE' 
      ? `Bayar lunas utang ke ${personName}` 
      : `Terima pelunasan piutang dari ${personName}`;
    
    const todayDate = new Date().toISOString().split('T')[0];

    const { error: txError } = await supabase
      .from("transactions")
      .insert([
        {
          user_id: session.user.id,
          type: transactionType,
          category: 'Pelunasan',
          amount: amount,
          note: transactionNote,
          transaction_date: todayDate
        }
      ]);

    if (txError) {
      toast.error("Berhasil ditandai lunas, namun gagal menyinkronkan dengan saldo.");
    } else {
      toast.success("Berhasil ditandai lunas dan disinkronkan dengan saldo.");
    }

    fetchDebts();
  };

  const payables = debts.filter(d => d.type === 'PAYABLE');
  const receivables = debts.filter(d => d.type === 'RECEIVABLE');

  const renderDebtCards = (data: Debt[]) => {
    if (isLoading) {
      return <p className="text-zinc-500">Memuat data dari database...</p>;
    }
    if (data.length === 0) {
      return (
        <div className="p-12 text-center bg-white border border-zinc-100 rounded-[2rem] border-dashed">
          <Users className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-zinc-900">Belum Ada Data</h3>
          <p className="text-zinc-500 mt-2 max-w-sm mx-auto">Tidak ada catatan utang/piutang di kategori ini.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {data.map((debt) => {
            const isPaid = debt.status === 'PAID';
            
            return (
              <motion.div
                key={debt.id}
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
                          {debt.person_name}
                        </CardTitle>
                        <p className="text-xs text-zinc-400 mt-1">
                          Tenggat: {debt.due_date || 'Tidak ada'}
                        </p>
                      </div>
                      <div className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5",
                        isPaid ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      )}>
                        {isPaid ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                        {isPaid ? "Lunas" : "Belum Lunas"}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="mt-2">
                      <div className="text-2xl font-bold tracking-tight text-zinc-900">
                        Rp {Number(debt.amount).toLocaleString('id-ID')}
                      </div>
                      {debt.note && (
                        <p className="mt-3 text-sm text-zinc-500 border-l-2 border-zinc-200 pl-3">
                          "{debt.note}"
                        </p>
                      )}
                    </div>
                  </CardContent>
                  {!isPaid && (
                    <CardFooter className="bg-zinc-50/50 border-t border-zinc-100 p-4 mt-auto justify-end">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-full border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 font-medium"
                        onClick={() => handleMarkAsPaid(debt.id, debt.type, debt.person_name, Number(debt.amount))}
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Tandai Lunas
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <PageWrapper className="space-y-10">
      <AnimatedItem className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Utang Piutang</h1>
          <p className="text-zinc-500 mt-2">Kelola catatan utang dan piutang Anda.</p>
        </div>
        <AddDebtDialog onAddDebt={handleAddDebt} />
      </AnimatedItem>

      <AnimatedItem className="mt-10">
        <Tabs defaultValue="payable" className="w-full">
          <TabsList className="bg-zinc-100 p-1 rounded-2xl mb-8">
            <TabsTrigger 
              value="payable" 
              className="rounded-xl px-6 py-2.5 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:shadow-sm text-zinc-500"
            >
              Utang Saya
            </TabsTrigger>
            <TabsTrigger 
              value="receivable" 
              className="rounded-xl px-6 py-2.5 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:shadow-sm text-zinc-500"
            >
              Piutang
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="payable" className="focus-visible:outline-none focus-visible:ring-0 mt-0">
            {renderDebtCards(payables)}
          </TabsContent>
          
          <TabsContent value="receivable" className="focus-visible:outline-none focus-visible:ring-0 mt-0">
            {renderDebtCards(receivables)}
          </TabsContent>
        </Tabs>
      </AnimatedItem>
    </PageWrapper>
  );
}
