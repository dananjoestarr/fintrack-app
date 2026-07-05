"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { Transaction } from "@/types";
import { supabase } from "@/lib/supabase";
import { PageWrapper, AnimatedItem } from "@/components/AnimatedWrapper";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { ExpenseChart } from "@/components/expense-chart";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Gagal memuat data transaksi");
    } else {
      setTransactions(data || []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const incomeThisMonth = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  
  const expenseThisMonth = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const initialSaldo = 0;
  const totalSaldo = initialSaldo + incomeThisMonth - expenseThisMonth;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const expenseData = transactions
    .filter(tx => {
      if (tx.type !== 'EXPENSE') return false;
      const txDate = new Date(tx.transaction_date);
      return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
    })
    .reduce((acc, tx) => {
      const existing = acc.find(item => item.name === tx.category);
      if (existing) {
        existing.value += Number(tx.amount);
      } else {
        acc.push({ name: tx.category, value: Number(tx.amount) });
      }
      return acc;
    }, [] as { name: string, value: number }[])
    .sort((a, b) => b.value - a.value);

  const handleAddTransaction = async (newTx: Omit<Transaction, "id" | "user_id" | "created_at">): Promise<boolean> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Sesi telah habis, silakan login kembali.");
      return false;
    }

    const { data, error } = await supabase
      .from("transactions")
      .insert([
        {
          ...newTx,
          user_id: session.user.id, 
        }
      ])
      .select();

    if (error) {
      toast.error("Gagal menyimpan data: " + error.message);
      return false;
    } else {
      await fetchTransactions();
      return true;
    }
  };

  return (
    <PageWrapper className="space-y-10">
      <AnimatedItem className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Dashboard</h1>
          <p className="text-zinc-500 mt-2">Ringkasan keuangan Anda bulan ini.</p>
        </div>
        <AddTransactionDialog onAddTransaction={handleAddTransaction} />
      </AnimatedItem>

      <AnimatedItem className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-3">
        <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl p-4 md:p-6 col-span-2 md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 p-0 mb-3">
            <CardTitle className="text-sm font-medium text-zinc-500">Total Saldo</CardTitle>
            <div className="p-2 bg-zinc-50 rounded-full">
              <Wallet className="h-5 w-5 text-zinc-700" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
              Rp {totalSaldo.toLocaleString('id-ID')}
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl p-4 md:p-6 col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 p-0 mb-3">
            <CardTitle className="text-sm font-medium text-zinc-500">Pemasukan</CardTitle>
            <div className="p-2 bg-emerald-50 rounded-full">
              <ArrowUpCircle className="h-5 w-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-xl md:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
              + Rp {incomeThisMonth.toLocaleString('id-ID')}
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl p-4 md:p-6 col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 p-0 mb-3">
            <CardTitle className="text-sm font-medium text-zinc-500">Pengeluaran</CardTitle>
            <div className="p-2 bg-rose-50 rounded-full">
              <ArrowDownCircle className="h-5 w-5 text-rose-500" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-xl md:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
              - Rp {expenseThisMonth.toLocaleString('id-ID')}
            </div>
          </CardContent>
        </Card>
      </AnimatedItem>
      
      <AnimatedItem className="mt-8 md:mt-10 flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
        <div className="w-full lg:w-2/3 order-2 lg:order-1">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 mb-6">Daftar Transaksi</h2>
          {isLoading ? (
            <p className="text-zinc-500">Memuat data dari database...</p>
          ) : transactions.length > 0 ? (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {transactions.map((tx) => (
                  <motion.div 
                    key={tx.id} 
                    layout
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="flex justify-between items-center p-5 bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-3 rounded-full",
                        tx.type === 'INCOME' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                      )}>
                        {tx.type === 'INCOME' ? <ArrowUpCircle className="h-5 w-5" /> : <ArrowDownCircle className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900">{tx.category}</p>
                        <p className="text-sm text-zinc-500 mt-1">{tx.transaction_date} {tx.note ? `— ${tx.note}` : ""}</p>
                      </div>
                    </div>
                    <div className={cn(
                      "font-bold text-lg",
                      tx.type === 'INCOME' ? 'text-emerald-600' : 'text-zinc-900'
                    )}>
                      {tx.type === 'INCOME' ? '+' : '-'} Rp {Number(tx.amount).toLocaleString('id-ID')}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="p-8 text-center bg-white border border-zinc-100 rounded-3xl border-dashed">
              <p className="text-zinc-500">Belum ada transaksi di database.</p>
            </div>
          )}
        </div>
        <div className="w-full lg:w-1/3 order-1 lg:order-2">
          <ExpenseChart data={expenseData} />
        </div>
      </AnimatedItem>
    </PageWrapper>
  );
}

// Inline helper for classes since we moved it up
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
