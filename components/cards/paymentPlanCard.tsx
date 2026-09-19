import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface PaymentPlanCardProps {
    terms: string[];
}

export const PaymentPlanCard: React.FC<PaymentPlanCardProps> = ({ terms }) => {
    return (
        <div className="max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-100">
            <p className="text-lg  font-bold pb-4 text-gray-700 text-center"> OR we have new Payment Plan
            </p>
            <ul className="space-y-4">
                {terms.map((term, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                        <span className="text-sm font-medium leading-snug text-gray-700">
                            {term}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};