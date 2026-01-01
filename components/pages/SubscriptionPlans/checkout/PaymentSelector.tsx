import React from 'react';
import { Check, Info } from 'lucide-react';
import { CheckoutMode, PlanDetails } from '../type';

export const PRO_PLAN: PlanDetails = {
  name: "Pro Plan",
  price: 49,
  period: "month",
  features: [
    { id: '1', text: "Send review requests via Google and Facebook." },
    { id: '2', text: "Full access to paid features after trial ends." },
    { id: '3', text: "Unlimited review requests per month" },
    { id: '4', text: "AI-generated professional, multilingual replies." },
    { id: '5', text: "Create custom message templates with review links." },
    { id: '6', text: "Advanced analytics dashboard" },
  ]
};
