import React from 'react';
import { TrendingUp } from 'lucide-react';

const BalanceCard: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-6 rounded-2xl text-white">
      <h3 className="text-lg font-medium mb-2 opacity-90">Total Balance</h3>
      <div className="text-4xl font-bold mb-4">$72,839.00</div>
      <div className="flex items-center space-x-2">
        <TrendingUp className="w-4 h-4 text-green-300" />
        <span className="text-green-300 text-sm font-medium">12.5% vs last month</span>
      </div>
    </div>
  );
};

export default BalanceCard;
