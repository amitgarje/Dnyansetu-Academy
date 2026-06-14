import React from 'react';
import { CheckCircle2, Clock, AlertCircle, CreditCard, ArrowUpRight } from 'lucide-react';

const statusConfig = {
  paid:               { label: 'Paid',                bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200', icon: CheckCircle2, iconColor: 'text-green-500' },
  pending:            { label: 'Pending',             bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200', icon: Clock,        iconColor: 'text-amber-500' },
  verification:       { label: 'Under Verification',  bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',  icon: AlertCircle,  iconColor: 'text-blue-500' },
};

const PaymentCard = ({ payment }) => {
  const { batch, amount, dueDate, status, paidDate, transactionId } = payment;
  const sc = statusConfig[status] || statusConfig.pending;
  const StatusIcon = sc.icon;

  return (
    <div className={`bg-white rounded-2xl border ${sc.border} shadow-sm p-4 flex flex-col gap-3`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-blue/10 flex items-center justify-center">
            <CreditCard className="w-4.5 h-4.5 text-brand-blue" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800 leading-tight">{batch}</p>
            {transactionId && <p className="text-xs text-gray-400">#{transactionId}</p>}
          </div>
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
          <StatusIcon className={`w-3 h-3 ${sc.iconColor}`} />
          {sc.label}
        </span>
      </div>

      {/* Amount */}
      <div className="flex items-end justify-between border-t border-gray-50 pt-3">
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Fee Amount</p>
          <p className="text-xl font-extrabold text-gray-900">₹{amount.toLocaleString('en-IN')}</p>
        </div>
        <div className="text-right">
          {paidDate ? (
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Paid On</p>
              <p className="text-sm font-semibold text-green-600">{paidDate}</p>
            </div>
          ) : dueDate ? (
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Due Date</p>
              <p className="text-sm font-semibold text-amber-600">{dueDate}</p>
            </div>
          ) : null}
        </div>
      </div>

      {status !== 'paid' && (
        <button className="w-full flex items-center justify-center gap-1.5 bg-brand-blue hover:bg-blue-900 text-white text-xs font-bold py-2.5 rounded-xl transition-colors duration-200">
          Submit Payment <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default PaymentCard;
