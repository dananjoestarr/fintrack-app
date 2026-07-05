"use client";

import { useState } from "react";
import { Coins } from "lucide-react";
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

interface TopUpWishlistDialogProps {
  wishlistId: string;
  wishlistName: string;
  onTopUp: (id: string, amount: number) => void;
}

export function TopUpWishlistDialog({ wishlistId, wishlistName, onTopUp }: TopUpWishlistDialogProps) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    onTopUp(wishlistId, Number(amount));
    setAmount("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button variant="outline" size="sm" className="rounded-full border-zinc-200 text-zinc-700 hover:bg-zinc-100 font-medium">
            <Coins className="mr-2 h-4 w-4 text-emerald-500" />
            Nabung
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-[400px] bg-white rounded-[2rem] p-8 border-zinc-100 shadow-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Top Up: {wishlistName}</DialogTitle>
            <DialogDescription>
              Masukkan nominal uang yang ingin ditabung hari ini.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 mt-2">
            <div className="grid gap-2">
              <Label htmlFor="topupAmount">Nominal (Rp)</Label>
              <Input
                id="topupAmount"
                type="number"
                placeholder="50000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                className="rounded-xl border-zinc-200"
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button type="submit" className="bg-emerald-600 text-white rounded-xl px-6 hover:bg-emerald-700 w-full">
              Simpan Tabungan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
