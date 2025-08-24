import { Container, Title, SimpleGrid, Card, Image, Text, Button, Group } from '@mantine/core';
import { Link } from 'react-router';

// Mock movie data
const movies = [
  {
    id: '1',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=The+Matrix',
    year: 1999,
    rating: 'R',
    duration: '2h 16m'
  },
  {
    id: '2',
    title: 'Inception',
    description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Inception',
    year: 2010,
    rating: 'PG-13',
    duration: '2h 28m'
  },
  {
    id: '3',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Interstellar',
    year: 2014,
    rating: 'PG-13',
    duration: '2h 49m'
  },
  {
    id: '4',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=The+Dark+Knight',
    year: 2008,
    rating: 'PG-13',
    duration: '2h 32m'
  },
  {
    id: '5',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Pulp+Fiction',
    year: 1994,
    rating: 'R',
    duration: '2h 34m'
  },
  {
    id: '6',
    title: 'Fight Club',
    description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
    image: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Fight+Club',
    year: 1999,
    rating: 'R',
    duration: '2h 19m'
  }
];

export const HomePage = () => {
  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="xl" ta="center">
        Featured Movies
      </Title>
      
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {movies.map((movie) => (
          <Card key={movie.id} shadow="sm" padding="lg" radius="md" withBorder>
            <Card.Section>
              <Image
                src={movie.image}
                height={300}
                alt={movie.title}
                fallbackSrc="https://via.placeholder.com/300x450/1a1a1a/ffffff?text=No+Image"
              />
            </Card.Section>

            <Group justify="space-between" mt="md" mb="xs">
              <Text fw={500} size="lg">
                {movie.title}
              </Text>
              <Text size="sm" c="dimmed">
                {movie.year}
              </Text>
            </Group>

            <Text size="sm" c="dimmed" mb="md" lineClamp={2}>
              {movie.description}
            </Text>

            <Group justify="space-between" mb="md">
              <Text size="sm" c="dimmed">
                {movie.rating} • {movie.duration}
              </Text>
            </Group>

            <Button 
              component={Link} 
              to={`/movie/${movie.id}`}
              variant="filled" 
              color="red" 
              fullWidth
            >
              Watch Now
            </Button>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  );
};
