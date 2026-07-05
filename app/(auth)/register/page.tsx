"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      alert("Registrasi berhasil! Silakan login.");
      router.push("/login");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-zinc-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        <Card className="w-full border-zinc-100 shadow-xl rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl font-bold text-zinc-900 tracking-tight text-center">Daftar Akun</CardTitle>
            <CardDescription className="text-center text-zinc-500">
              Buat akun baru untuk mulai mencatat keuangan Anda.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-5">
              {error && (
                <div className="text-sm text-rose-500 bg-rose-50 p-3 rounded-xl border border-rose-100 text-center">
                  {error}
                </div>
              )}
              <div className="space-y-2.5">
                <Label htmlFor="email" className="text-zinc-700 font-medium ml-1">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="nama@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border-zinc-200 focus-visible:ring-4 focus-visible:ring-[#007AFF]/20 focus-visible:border-[#007AFF] transition-all duration-300 h-11"
                  required 
                />
              </div>
              <div className="space-y-2.5">
                <Label htmlFor="password" className="text-zinc-700 font-medium ml-1">Password</Label>
                <Input 
                  id="password" 
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl border-zinc-200 focus-visible:ring-4 focus-visible:ring-[#007AFF]/20 focus-visible:border-[#007AFF] transition-all duration-300 h-11"
                  required 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-5 pt-2 pb-8">
              <motion.div whileTap={{ scale: 0.95 }} className="w-full">
                <Button 
                  className="w-full bg-zinc-900 text-white hover:bg-zinc-800 rounded-full h-12 shadow-md font-medium text-base transition-colors" 
                  type="submit" 
                  disabled={loading}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Daftar"}
                </Button>
              </motion.div>
              <div className="text-sm text-center text-zinc-500">
                Sudah punya akun? <Link href="/login" className="text-zinc-900 font-semibold hover:underline">Masuk</Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
