// Mock Stripe API service for demo purposes
// In a real application, this would call your backend API

export interface CreatePaymentIntentRequest {
  planId: string;
  amount: number;
  currency: string;
}

export interface PaymentIntentResponse {
  clientSecret: string;
  amount: number;
  currency: string;
}

export const createPaymentIntent = async (request: CreatePaymentIntentRequest): Promise<PaymentIntentResponse> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, this would call your backend:
  // const response = await fetch('/api/create-payment-intent', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(request)
  // });
  // return response.json();
  
  // Mock response
  return {
    clientSecret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
    amount: request.amount,
    currency: request.currency
  };
};
