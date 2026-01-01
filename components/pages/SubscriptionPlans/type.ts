export type Step = 'plan' | 'checkout' | 'success';
export type CheckoutMode = 'trial' | 'buy_now';

export interface PlanFeature {
  id: string;
  text: string;
}

export interface PlanDetails {
  name: string;
  price: number;
  period: string;
  features: PlanFeature[];
}

export type PaymentMethod = 'card' | 'google' | 'apple';