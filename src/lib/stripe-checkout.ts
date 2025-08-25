export interface CreateCheckoutRequest {
  planId: string;
  planName: string;
  price: number;
  userId: string;
}

export interface CheckoutResponse {
  url: string;
}

export const createCheckoutSession = async (request: CreateCheckoutRequest): Promise<CheckoutResponse> => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const response = await fetch(`${supabaseUrl}/functions/v1/stripe-create-checkout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('Failed to create checkout session');
  }

  return response.json();
};
