"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart as PieChartIcon } from "lucide-react";

interface ExpenseData {
  name: string;
  value: number;
}

interface ExpenseChartProps {
  data: ExpenseData[];
}

const COLORS = [
  '#007AFF', // Apple Blue
  '#5AC8FA', // Cyan
  '#AF52DE', // Purple
  '#8E8E93', // Gray
  '#FF9500', // Orange
  '#FF3B30', // Red
  '#34C759', // Green
];

export function ExpenseChart({ data }: ExpenseChartProps) {
  const currentMonth = new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const totalExpense = data.reduce((acc, curr) => acc + curr.value, 0);

  if (data.length === 0) {
    return (
      <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl overflow-hidden h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-zinc-400" />
            Distribusi Pengeluaran
          </CardTitle>
          <p className="text-sm text-zinc-500 mt-1">Periode: {currentMonth}</p>
        </CardHeader>
        <CardContent className="h-[200px] md:h-[250px] flex items-center justify-center">
          <p className="text-sm text-zinc-500 text-center">Belum ada data pengeluaran bulan ini.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-zinc-100 shadow-sm bg-white rounded-3xl overflow-hidden h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-zinc-900 flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-zinc-400" />
          Distribusi Pengeluaran
        </CardTitle>
        <p className="text-sm text-zinc-500 mt-1">Periode: {currentMonth}</p>
      </CardHeader>
      <CardContent className="w-full mt-2 pb-6">
        <div className="relative h-[200px] md:h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="90%"
                paddingAngle={4}
                dataKey="value"
                stroke="none"
                style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.1))" }}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Nominal']}
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  borderRadius: '0.75rem', 
                  border: 'none', 
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                  color: '#18181b', // zinc-900
                  fontWeight: 500
                }}
                itemStyle={{ color: '#52525b' }} // zinc-600
              />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] font-semibold text-zinc-400 tracking-wider">TOTAL</span>
            <span className="text-sm md:text-base font-bold text-zinc-900 mt-0.5">
              Rp {totalExpense.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {data.map((entry, index) => {
            const percentage = ((entry.value / totalExpense) * 100).toFixed(1);
            return (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-zinc-700 font-medium truncate max-w-[120px] md:max-w-[150px]">{entry.name}</span>
                </div>
                <div className="text-zinc-500 text-right shrink-0">
                  <span className="font-semibold text-zinc-900 mr-2">Rp {entry.value.toLocaleString('id-ID')}</span>
                  <span className="text-xs text-zinc-400">({percentage}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
