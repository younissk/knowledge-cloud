import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { planId, planName, price, userId } = await req.json()

    // Get environment variables with fallbacks
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY')
    const frontendUrl = Deno.env.get('FRONTEND_URL') || 'http://localhost:5173'

    if (!stripeSecretKey) {
      throw new Error('STRIPE_SECRET_KEY environment variable is not set')
    }

    // Ensure URLs have proper schemes
    const successUrl = `${frontendUrl}/subscription?success=true&session_id={CHECKOUT_SESSION_ID}`
    const cancelUrl = `${frontendUrl}/subscription?canceled=true`

    console.log('Creating checkout session:', {
      planId,
      planName,
      price,
      userId,
      frontendUrl,
      successUrl,
      cancelUrl
    })

    // Create checkout session directly with Stripe API
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Stripe-Version': '2023-10-16',
      },
      body: new URLSearchParams({
        'payment_method_types[]': 'card',
        'line_items[0][price_data][currency]': 'usd',
        'line_items[0][price_data][product_data][name]': `${planName} Plan`,
        'line_items[0][price_data][product_data][description]': `Subscription to ${planName} plan`,
        'line_items[0][price_data][unit_amount]': Math.round(price * 100).toString(),
        'line_items[0][price_data][recurring][interval]': 'month',
        'line_items[0][quantity]': '1',
        'mode': 'subscription',
        'success_url': successUrl,
        'cancel_url': cancelUrl,
        'metadata[planId]': planId,
        'metadata[userId]': userId,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Stripe API error:', response.status, errorData)
      throw new Error(`Stripe API error: ${response.statusText} - ${errorData}`)
    }

    const session = await response.json()
    console.log('Checkout session created:', session.id)

    return new Response(
      JSON.stringify({ url: session.url }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('Error creating checkout session:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})
