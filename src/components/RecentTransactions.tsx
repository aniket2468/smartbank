import React from 'react';

interface Transaction {
  id: string;
  name: string;
  description: string;
  amount: number;
  icon: string;
  color: string;
}

const RecentTransactions: React.FC = () => {
  const transactions: Transaction[] = [
    {
      id: '1',
      name: 'Netflix',
      description: 'Monthly Subscription',
      amount: -15.99,
      icon: 'N',
      color: 'bg-red-500'
    },
    {
      id: '2',
      name: 'Amazon',
      description: 'Online Shopping',
      amount: -89.50,
      icon: '📦',
      color: 'bg-orange-500'
    },
    {
      id: '3',
      name: 'Salary Deposit',
      description: 'From Work Inc.',
      amount: 2500.00,
      icon: '$',
      color: 'bg-green-500'
    },
    {
      id: '4',
      name: 'Local Grocers',
      description: 'Groceries',
      amount: -124.80,
      icon: '🛒',
      color: 'bg-blue-500'
    }
  ];

  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-white">Recent Transactions</h3>
      </div>
      
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full ${transaction.color} flex items-center justify-center text-white font-bold`}>
                {transaction.icon}
              </div>
              <div>
                <p className="text-white font-medium">{transaction.name}</p>
                <p className="text-slate-400 text-sm">{transaction.description}</p>
              </div>
            </div>
            <div className={`font-bold ${transaction.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6">
        <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
          View All
        </button>
      </div>
    </div>
  );
};

export default RecentTransactions;
