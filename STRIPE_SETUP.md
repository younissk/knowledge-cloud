# Stripe Integration Setup (Edge Functions)

This application uses **Stripe Checkout Links** with **Supabase Edge Functions** for secure subscription payments. This approach is more secure and reliable than client-side payment forms.

## Why This Approach?

✅ **More Secure** - Payment data never touches your servers  
✅ **PCI Compliant** - Stripe handles all compliance requirements  
✅ **Simpler Code** - No complex payment form validation  
✅ **Better UX** - Stripe's optimized checkout experience  
✅ **Reliable** - Fewer points of failure  

## Environment Variables

### Frontend (.env)

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Supabase Edge Functions

```bash
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
FRONTEND_URL=http://localhost:5173  # or your production URL
```

## Deployment Steps

### 1. Deploy Edge Functions

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Deploy functions
supabase functions deploy stripe-create-checkout
supabase functions deploy stripe-webhook
```

### 2. Set Environment Variables

```bash
# Set Stripe secret key
supabase secrets set STRIPE_SECRET_KEY=sk_test_your_key_here

# Set frontend URL
supabase secrets set FRONTEND_URL=http://localhost:5173
```

### 3. Configure Stripe Webhooks

In your Stripe Dashboard:

- Go to **Developers > Webhooks**
- Add endpoint: `https://your-project.supabase.co/functions/v1/stripe-webhook`
- Select events: `checkout.session.completed`, `customer.subscription.deleted`

## How It Works

1. **User selects plan** → Frontend calls Edge Function
2. **Edge Function creates checkout session** → Calls Stripe API
3. **User redirected to Stripe** → Secure payment processing
4. **Payment success** → Stripe redirects back with success/cancel
5. **Webhook notification** → Stripe notifies your webhook endpoint

## Testing

Use Stripe's test card numbers:

- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002
- **3D Secure**: 4000 0025 0000 3155

## Production Considerations

- **Webhook Verification**: Implement proper signature verification
- **Error Handling**: Add comprehensive error logging
- **Database Updates**: Integrate webhooks with your user database
- **Monitoring**: Set up alerts for failed payments
- **HTTPS**: Ensure all URLs use HTTPS in production

## Security Notes

- Never expose your Stripe secret key in frontend code
- Always verify webhook signatures in production
- Use environment variables for all sensitive data
- Implement proper error handling and logging
- Monitor webhook delivery and failures
