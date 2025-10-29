import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { WeeklySummary as WeeklySummaryType, MonthlySummary } from '@/types/transaction';
import { formatCurrency } from '@/utils/analytics';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';

interface WeeklySummaryProps {
  summary: WeeklySummaryType;
  monthlySummary: MonthlySummary;
}

export const WeeklySummary = ({ summary, monthlySummary }: WeeklySummaryProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5" />
        <h2 className="text-lg font-semibold">Last 7 Days</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-card bg-gradient-income text-income-foreground">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Income</p>
                <p className="text-2xl font-bold">{formatCurrency(summary.totalIncome)}</p>
              </div>
              <TrendingUp className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-xs opacity-75 mt-2">
              Avg: {formatCurrency(summary.avgDailyIncome)}/day
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card bg-gradient-expense text-expense-foreground">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Expenses</p>
                <p className="text-2xl font-bold">{formatCurrency(summary.totalExpenses)}</p>
              </div>
              <TrendingDown className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-xs opacity-75 mt-2">
              Avg: {formatCurrency(summary.avgDailyExpense)}/day
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card bg-gradient-balance text-balance-foreground">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Net Balance</p>
                <p className="text-2xl font-bold">{formatCurrency(summary.netBalance)}</p>
              </div>
              <DollarSign className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-xs opacity-75 mt-2">
              {summary.netBalance >= 0 ? 'Positive' : 'Negative'} cash flow
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4 mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5" />
          <h2 className="text-lg font-semibold">Monthly Averages (Last 30 Days)</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="shadow-card bg-gradient-income text-income-foreground">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Average Monthly Income</p>
                  <p className="text-2xl font-bold">{formatCurrency(monthlySummary.avgMonthlyIncome)}</p>
                </div>
                <TrendingUp className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-expense text-expense-foreground">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Average Monthly Expenses</p>
                  <p className="text-2xl font-bold">{formatCurrency(monthlySummary.avgMonthlyExpense)}</p>
                </div>
                <TrendingDown className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};