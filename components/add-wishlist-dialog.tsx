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
import { Wishlist } from "@/types";

interface AddWishlistDialogProps {
  onAddWishlist: (wishlist: Omit<Wishlist, "id" | "user_id" | "created_at" | "saved_amount" | "status">) => Promise<boolean>;
}

export function AddWishlistDialog({ onAddWishlist }: AddWishlistDialogProps) {
  const [open, setOpen] = useState(false);
  const [targetName, setTargetName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName || !targetAmount) return;

    setIsLoading(true);
    const success = await onAddWishlist({
      target_name: targetName,
      target_amount: Number(targetAmount),
      target_date: targetDate || null,
    });
    setIsLoading(false);

    if (success) {
      toast.success("Target Tabungan Berhasil Disimpan");
      // Reset form
      setTargetName("");
      setTargetAmount("");
      setTargetDate("");
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="bg-zinc-900 text-white hover:bg-zinc-800 rounded-full px-5 shadow-sm font-medium w-full md:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Target Tabungan
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-[450px] bg-white rounded-[2rem] p-8 border-zinc-100 shadow-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Target Tabungan Baru</DialogTitle>
            <DialogDescription>
              Tentukan barang impian atau target finansial Anda.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 mt-2">
            <div className="grid gap-2">
              <Label htmlFor="targetName">Nama Target</Label>
              <Input
                id="targetName"
                placeholder="Misal: Beli Laptop Baru"
                value={targetName}
                onChange={(e) => setTargetName(e.target.value)}
                required
                className="rounded-xl border-zinc-200"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="targetAmount">Target Nominal (Rp)</Label>
              <Input
                id="targetAmount"
                type="number"
                placeholder="10000000"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                required
                min="1"
                className="rounded-xl border-zinc-200"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="targetDate">Tenggat Waktu</Label>
              <Input
                id="targetDate"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="rounded-xl border-zinc-200"
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button type="submit" disabled={isLoading} className="bg-zinc-900 text-white rounded-xl px-6 hover:bg-zinc-800 w-full sm:w-auto">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Simpan Target
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
