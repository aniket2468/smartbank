import React from 'react';
import { CreditCard as CreditCardIcon } from 'lucide-react';

const CreditCard: React.FC = () => {
  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-white">SmartBank Platinum</h3>
        <CreditCardIcon className="w-8 h-8 text-slate-400" />
      </div>
      
      <div className="mb-6">
        <p className="text-sm text-slate-400 mb-2">Card Number</p>
        <p className="text-lg font-mono text-white">**** **** **** 3862</p>
      </div>
    </div>
  );
};

export default CreditCard;
