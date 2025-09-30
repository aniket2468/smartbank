import React from 'react';
import { Bell, TrendingUp, Eye } from 'lucide-react';
import BalanceCard from './BalanceCard';
import CreditCard from './CreditCard';
import RecentTransactions from './RecentTransactions';
import IncomeChart from './IncomeChart';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 bg-slate-950 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Alex!</h1>
          <p className="text-slate-400">Here's your financial overview for today.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
            <Bell className="w-5 h-5 text-slate-400" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Balance and Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BalanceCard />
            <CreditCard />
          </div>

          {/* Income Chart */}
          <IncomeChart />
        </div>

        {/* Right Column - Recent Transactions */}
        <div className="lg:col-span-1">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
