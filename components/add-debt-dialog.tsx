"use client";

import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Debt, DebtType } from "@/types";

interface AddDebtDialogProps {
  onAddDebt: (debt: Omit<Debt, "id" | "user_id" | "created_at" | "status">) => Promise<boolean>;
}

export function AddDebtDialog({ onAddDebt }: AddDebtDialogProps) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<DebtType>("PAYABLE");
  const [personName, setPersonName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [note, setNote] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!personName || !amount) return;

    setIsLoading(true);
    const success = await onAddDebt({
      type,
      person_name: personName,
      amount: Number(amount),
      due_date: dueDate || null,
      note: note || null,
    });
    setIsLoading(false);

    if (success) {
      toast.success("Catatan Utang/Piutang Berhasil Disimpan");
      // Reset form
      setType("PAYABLE");
      setPersonName("");
      setAmount("");
      setDueDate("");
      setNote("");
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="bg-zinc-900 text-white hover:bg-zinc-800 rounded-full px-5 shadow-sm font-medium w-full md:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Catat Utang/Piutang Baru
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-[450px] bg-white rounded-[2rem] p-8 border-zinc-100 shadow-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Catat Transaksi Baru</DialogTitle>
            <DialogDescription>
              Catat utang yang harus Anda bayar atau piutang yang harus Anda tagih.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 mt-2">
            <div className="grid gap-2">
              <Label>Tipe Transaksi</Label>
              <Select value={type} onValueChange={(val) => setType(val as DebtType)}>
                <SelectTrigger className="rounded-xl border-zinc-200">
                  <SelectValue placeholder="Pilih tipe" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-zinc-200 shadow-xl">
                  <SelectItem value="PAYABLE" className="rounded-lg">Utang (Saya Pinjam)</SelectItem>
                  <SelectItem value="RECEIVABLE" className="rounded-lg">Piutang (Orang Pinjam)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="personName">Nama Pihak Terkait</Label>
              <Input
                id="personName"
                placeholder="Misal: Budi"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                required
                className="rounded-xl border-zinc-200"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="amount">Nominal Uang (Rp)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="100000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                className="rounded-xl border-zinc-200"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dueDate">Tenggat Waktu (Opsional)</Label>
              <Input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-xl border-zinc-200"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="note">Catatan Tambahan (Opsional)</Label>
              <Input
                id="note"
                placeholder="Misal: Uang makan siang"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="rounded-xl border-zinc-200"
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button type="submit" disabled={isLoading} className="bg-zinc-900 text-white rounded-xl px-6 hover:bg-zinc-800 w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Simpan Data
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
