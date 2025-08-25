import { useState, useEffect } from "react";
import {
  Container,
  Title,
  Card,
  Text,
  Button,
  Stack,
  Alert,
  Group,
  Box,
  ThemeIcon,
  RingProgress,
  SimpleGrid,
} from "@mantine/core";
import { Check, Crown, Star, Shield, Bolt, Users } from "tabler-icons-react";
import { useAuth } from "../contexts/AuthContext";
import { createCheckoutSession } from "../lib/stripe-checkout";
import { useSearchParams } from "react-router-dom";

const subscriptionPlan = {
  id: "premium",
  name: "KnowledgeFlix Premium",
  price: 14.99,
  period: "month",
  features: [
    "Unlimited access to all knowledge videos",
    "4K Ultra HD + HDR content quality",
    "Watch on unlimited devices simultaneously",
    "Ad-free experience",
    "Download videos for offline viewing",
    "Exclusive premium content library",
    "Priority customer support",
    "Cancel anytime, no commitment",
  ],
  icon: Crown,
};

export const SubscriptionPage = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  // Check for success/cancel from Stripe redirect
  useEffect(() => {
    const successParam = searchParams.get('success');
    const canceledParam = searchParams.get('canceled');
    
    if (successParam === 'true') {
      setSuccess(true);
    } else if (canceledParam === 'true') {
      setError('Payment was canceled');
    }
  }, [searchParams]);

  const handleSubscribe = async () => {
    if (!user?.id) {
      setError('Please log in to subscribe');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const checkout = await createCheckoutSession({
        planId: subscriptionPlan.id,
        planName: subscriptionPlan.name,
        price: subscriptionPlan.price,
        userId: user.id,
      });

      // Redirect to Stripe Checkout
      window.location.href = checkout.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create checkout session');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Container size="md" py="xl">
        <Card shadow="xl" p="xl" radius="lg" withBorder>
          <Stack align="center" gap="xl">
            <RingProgress
              size={120}
              thickness={8}
              sections={[{ value: 100, color: 'green' }]}
              label={
                <ThemeIcon size={60} radius="xl" color="green">
                  <Check size={30} />
                </ThemeIcon>
              }
            />
            <div style={{ textAlign: "center" }}>
              <Title order={1} mb="md" c="green">
                Welcome to KnowledgeFlix Premium!
              </Title>
              <Text size="lg" c="dimmed" mb="xl">
                You now have unlimited access to our entire knowledge library.
              </Text>
            </div>
            <Button 
              component="a" 
              href="/home" 
              variant="gradient" 
              gradient={{ from: 'blue', to: 'cyan' }}
              size="lg"
              leftSection={<Star size={20} />}
            >
              Start Learning Now
            </Button>
          </Stack>
        </Card>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Hero Section */}
        <div style={{ textAlign: "center" }}>
          <Title 
            order={1} 
            size="3rem" 
            mb="md"
          >
            Unlock Unlimited Knowledge
          </Title>
          <Text size="xl" c="dimmed" mb="lg">
            Join thousands of learners who are already expanding their minds
          </Text>
        </div>

        {/* Current Subscription Alert */}
        {user?.isSubscribed && (
          <Alert 
            title="You're Already a Premium Member!"
            icon={<Crown size={20} />}
          >
            You currently have access to all premium features. You can manage your subscription in your account settings.
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert 
            color="red" 
            title="Error" 
            onClose={() => setError(null)}
          >
            {error}
          </Alert>
        )}

        {/* Main Subscription Card */}
        <Card 
          shadow="xl" 
          p="xl" 
          radius="lg" 
          withBorder
        >
          <Stack gap="xl">
            {/* Header */}
            <div style={{ textAlign: "center" }}>
              <Group justify="center" mb="md">
                <ThemeIcon size={80} radius="xl" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
                  <Crown size={40} />
                </ThemeIcon>
              </Group>
              <Title order={2} mb="md">
                {subscriptionPlan.name}
              </Title>
              <div style={{ textAlign: "center" }}>
                <Text size="3rem" fw={900} c="blue">
                  ${subscriptionPlan.price}
                </Text>
                <Text size="lg" c="dimmed">
                  per {subscriptionPlan.period}
                </Text>
              </div>
            </div>

            {/* Features */}
            <Box>
              <Title order={3} mb="lg" ta="center">
                Everything You Need to Learn
              </Title>
              <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
                {subscriptionPlan.features.map((feature, index) => (
                  <Group key={index} gap="sm">
                    <ThemeIcon size={24} radius="xl" color="green" variant="light">
                      <Check size={16} />
                    </ThemeIcon>
                    <Text size="sm">{feature}</Text>
                  </Group>
                ))}
              </SimpleGrid>
            </Box>

            {/* CTA Button */}
            <div style={{ textAlign: "center" }}>
              <Button
                variant="gradient"
                gradient={{ from: 'blue', to: 'cyan' }}
                size="xl"
                fullWidth
                loading={loading}
                onClick={handleSubscribe}
                leftSection={<Star size={20} />}
                disabled={user?.isSubscribed}
              >
                {user?.isSubscribed ? 'Already Subscribed' : 'Start Your Premium Journey'}
              </Button>
              {!user?.isSubscribed && (
                <Text size="xs" c="dimmed" mt="xs">
                  No commitment • Cancel anytime • 30-day money-back guarantee
                </Text>
              )}
            </div>
          </Stack>
        </Card>

        {/* Trust Indicators */}
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          <Card shadow="sm" p="lg" radius="md" withBorder style={{ textAlign: "center" }}>
            <ThemeIcon size={48} radius="xl" color="green" mb="md" mx="auto">
              <Shield size={24} />
            </ThemeIcon>
            <Title order={4} mb="sm">Secure & Private</Title>
            <Text size="sm" c="dimmed">
              Your data is protected with enterprise-grade security
            </Text>
          </Card>
          
          <Card shadow="sm" p="lg" radius="md" withBorder style={{ textAlign: "center" }}>
            <ThemeIcon size={48} radius="xl" color="blue" mb="md" mx="auto">
              <Bolt size={24} />
            </ThemeIcon>
            <Title order={4} mb="sm">Instant Access</Title>
            <Text size="sm" c="dimmed">
              Start learning immediately after subscription
            </Text>
          </Card>
          
          <Card shadow="sm" p="lg" radius="md" withBorder style={{ textAlign: "center" }}>
            <ThemeIcon size={48} radius="xl" color="cyan" mb="md" mx="auto">
              <Users size={24} />
            </ThemeIcon>
            <Title order={4} mb="sm">Community</Title>
            <Text size="sm" c="dimmed">
              Join our global community of learners
            </Text>
          </Card>
        </SimpleGrid>

        {/* Payment Info */}
        <Card shadow="sm" p="lg" radius="md" withBorder>
          <Title order={3} mb="md">
            Secure Payment Processing
          </Title>
          <Text size="sm" c="dimmed">
            This application uses Stripe Checkout for secure payment processing. 
            Your payment information is handled securely by Stripe on their servers.
            We never store your payment details.
          </Text>
        </Card>
      </Stack>
    </Container>
  );
};
