import { useState, useEffect } from 'react';
import { Transaction, WeeklySummary as WeeklySummaryType, MonthlySummary } from '@/types/transaction';
import { getTransactions, saveTransactions } from '@/utils/localStorage';
import { calculateWeeklySummary, calculateMonthlySummary } from '@/utils/analytics';
import { TransactionForm } from '@/components/TransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { WeeklySummary } from '@/components/WeeklySummary';
import { CategoryAnalysis } from '@/components/CategoryAnalysis';
import { TransactionFilters } from '@/components/TransactionFilters';
import { BudgetTracker } from '@/components/BudgetTracker';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wallet } from 'lucide-react';

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const loadedTransactions = getTransactions();
    setTransactions(loadedTransactions);
    setFilteredTransactions(loadedTransactions);
  }, []);

  const handleTransactionAdded = (transaction: Transaction) => {
    const newTransactions = [transaction, ...transactions];
    setTransactions(newTransactions);
    setFilteredTransactions(newTransactions);
  };

  const handleTransactionDeleted = (id: string) => {
    const newTransactions = transactions.filter(t => t.id !== id);
    setTransactions(newTransactions);
    setFilteredTransactions(newTransactions.filter(t => 
      filteredTransactions.some(ft => ft.id === t.id)
    ));
  };

  const handleTransactionUpdated = (updatedTransaction: Transaction) => {
    const newTransactions = transactions.map(t => 
      t.id === updatedTransaction.id ? updatedTransaction : t
    );
    setTransactions(newTransactions);
    saveTransactions(newTransactions);
    
    // Update filtered transactions if the updated transaction was in the filtered list
    setFilteredTransactions(prev => 
      prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
  };

  const weeklySummary = calculateWeeklySummary(transactions);
  const monthlySummary = calculateMonthlySummary(transactions);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Wallet className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Student Finance Tracker</h1>
            </div>
            <ThemeToggle />
          </div>
          <p className="text-muted-foreground">
            Track your income and expenses to stay on top of your finances
          </p>
        </header>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="budgets">Budgets</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <TransactionForm onTransactionAdded={handleTransactionAdded} />
              </div>
              
              <div className="lg:col-span-2 space-y-8">
                <WeeklySummary summary={weeklySummary} monthlySummary={monthlySummary} />
                <TransactionList 
                  transactions={transactions.slice(0, 10)} 
                  onTransactionDeleted={handleTransactionDeleted}
                  onTransactionUpdated={handleTransactionUpdated}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <TransactionFilters 
              transactions={transactions}
              onFilterChange={setFilteredTransactions}
            />
            <TransactionList 
              transactions={filteredTransactions} 
              onTransactionDeleted={handleTransactionDeleted}
              onTransactionUpdated={handleTransactionUpdated}
            />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <CategoryAnalysis transactions={transactions} />
          </TabsContent>

          <TabsContent value="budgets" className="space-y-6">
            <BudgetTracker transactions={transactions} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
