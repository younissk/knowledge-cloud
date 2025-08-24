import { useState } from 'react';
import { 
  Container, 
  Title, 
  SimpleGrid, 
  Card, 
  Text, 
  Button, 
  Stack, 
  Badge, 
  Alert,
  List,
  Divider
} from '@mantine/core';
import { Check, Crown, Star } from 'tabler-icons-react';
import { useAuth } from '../contexts/AuthContext';

const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 8.99,
    period: 'month',
    features: [
      'Good video quality',
      'Watch on your TV or computer',
      'Unlimited movies and TV shows',
      'Cancel anytime'
    ],
    popular: false,
    icon: Star
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 13.99,
    period: 'month',
    features: [
      'Better video quality',
      'Watch on your TV, computer, or mobile device',
      'Unlimited movies and TV shows',
      'Watch on 2 screens at the same time',
      'Cancel anytime'
    ],
    popular: true,
    icon: Crown
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 17.99,
    period: 'month',
    features: [
      'Best video quality',
      'Watch on your TV, computer, or mobile device',
      'Unlimited movies and TV shows',
      'Watch on 4 screens at the same time',
      '4K + HDR content available',
      'Cancel anytime'
    ],
    popular: false,
    icon: Crown
  }
];

export const SubscriptionPage = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user } = useAuth();

  const handleSubscribe = async (planId: string) => {
    setLoading(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSelectedPlan(planId);
    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <Container size="md" py="xl">
        <Alert color="green" title="Subscription Successful!" mb="lg">
          Thank you for subscribing to KnowledgeFlix! You now have access to all our premium content.
        </Alert>
        <Button component="a" href="/home" variant="filled" color="red">
          Start Watching
        </Button>
      </Container>
    );
  }

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        <div style={{ textAlign: 'center' }}>
          <Title order={1} mb="md">
            Choose Your Plan
          </Title>
          <Text size="lg" c="dimmed">
            Select the perfect plan for your entertainment needs
          </Text>
        </div>

        {user?.isSubscribed && (
          <Alert color="blue" title="Current Subscription">
            You are currently subscribed to our service. You can upgrade or change your plan below.
          </Alert>
        )}

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          {subscriptionPlans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id} 
                shadow="md" 
                padding="xl" 
                radius="md" 
                withBorder
                style={{ 
                  position: 'relative',
                  border: plan.popular ? '2px solid #228be6' : undefined
                }}
              >
                {plan.popular && (
                  <Badge 
                    color="blue" 
                    variant="filled" 
                    style={{ 
                      position: 'absolute', 
                      top: -10, 
                      left: '50%', 
                      transform: 'translateX(-50%)' 
                    }}
                  >
                    Most Popular
                  </Badge>
                )}

                <Stack gap="md" align="center">
                  <IconComponent size={48} color={plan.popular ? '#228be6' : '#666'} />
                  
                  <Title order={2} ta="center">
                    {plan.name}
                  </Title>
                  
                  <div style={{ textAlign: 'center' }}>
                    <Text size="xl" fw={700}>
                      ${plan.price}
                    </Text>
                    <Text size="sm" c="dimmed">
                      per {plan.period}
                    </Text>
                  </div>

                  <Divider w="100%" />

                  <List spacing="sm" size="sm">
                    {plan.features.map((feature, index) => (
                      <List.Item key={index} icon={<Check size={16} color="green" />}>
                        {feature}
                      </List.Item>
                    ))}
                  </List>

                  <Button
                    variant={plan.popular ? "filled" : "outline"}
                    color={plan.popular ? "blue" : "gray"}
                    size="lg"
                    fullWidth
                    loading={loading && selectedPlan === plan.id}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    {user?.isSubscribed ? 'Change Plan' : 'Subscribe Now'}
                  </Button>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>

        <Card shadow="sm" p="lg" radius="md" withBorder>
          <Title order={3} mb="md">
            Payment Information
          </Title>
          <Text size="sm" c="dimmed">
            This is a demo application. In a real implementation, this would integrate with Stripe or another payment processor.
            Your payment information would be securely handled and encrypted.
          </Text>
        </Card>
      </Stack>
    </Container>
  );
};
