import { Transaction } from '@/types/transaction';
import { formatCurrency, formatDate } from '@/utils/analytics';
import { deleteTransaction, saveTransactions } from '@/utils/localStorage';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, Receipt } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { EditTransactionDialog } from './EditTransactionDialog';

interface TransactionListProps {
  transactions: Transaction[];
  onTransactionDeleted: (id: string) => void;
  onTransactionUpdated: (updatedTransaction: Transaction) => void;
}

export const TransactionList = ({ transactions, onTransactionDeleted, onTransactionUpdated }: TransactionListProps) => {
  const { toast } = useToast();
  
  const handleDelete = (id: string, type: string, amount: number) => {
    deleteTransaction(id);
    onTransactionDeleted(id);
    
    toast({
      title: "Transaction Deleted",
      description: `${type === 'income' ? 'Income' : 'Expense'} of ${formatCurrency(amount)} deleted`,
    });
  };

  if (transactions.length === 0) {
    return (
      <Card className="shadow-card">
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Transaction History
        </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Receipt className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No transactions yet</p>
            <p className="text-sm">Add your first transaction above to get started</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Transaction History
          <Badge variant="secondary" className="ml-auto">
            {transactions.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors animate-fade-in"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${
                  transaction.type === 'income' 
                    ? 'bg-income/10 text-income' 
                    : 'bg-expense/10 text-expense'
                }`}>
                  {transaction.type === 'income' ? '↗' : '↘'}
                </div>
                <div>
                  <p className="font-medium">{transaction.category}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(transaction.date)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'income' ? 'text-income' : 'text-expense'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </p>
                  <Badge 
                    variant={transaction.type === 'income' ? 'default' : 'destructive'}
                    className="text-xs"
                  >
                    {transaction.type}
                  </Badge>
                </div>
                
                <div className="flex gap-1">
                  <EditTransactionDialog 
                    transaction={transaction}
                    onSave={onTransactionUpdated}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(transaction.id, transaction.type, transaction.amount)}
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};