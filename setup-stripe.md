# Quick Stripe Setup

## 1. Set Environment Variables

Run these commands in your terminal:

```bash
# Set Stripe secret key (get from Stripe Dashboard)
supabase secrets set STRIPE_SECRET_KEY=sk_test_your_key_here

# Set frontend URL (use your actual URL)
supabase secrets set FRONTEND_URL=http://localhost:5173
```

## 2. Get Your Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Click "Developers" → "API keys"
3. Copy your **Secret key** (starts with `sk_test_`)

## 3. Test the Function

After setting environment variables, test with:

```bash
curl -X POST https://your-project.supabase.co/functions/v1/stripe-create-checkout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_anon_key" \
  -d '{
    "planId": "basic",
    "planName": "Basic",
    "price": 8.99,
    "userId": "test-user-123"
  }'
```

## 4. Common Issues

- **400 Bad Request**: Check if environment variables are set
- **401 Unauthorized**: Verify your Stripe secret key
- **URL Invalid**: Ensure FRONTEND_URL has proper scheme (http:// or https://)

## 5. Deploy Changes

```bash
supabase functions deploy stripe-create-checkout
```

