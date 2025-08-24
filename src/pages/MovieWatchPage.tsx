import { useParams, Link } from 'react-router';
import { Container, Title, Text, Button, Group, Stack, Paper, Image, Badge } from '@mantine/core';
import { ArrowLeft, PlayerPlay, Heart, Share } from 'tabler-icons-react';

// Mock movie data - in real app this would come from an API
const getMovieById = (id: string) => {
  const movies = {
    '1': {
      id: '1',
      title: 'The Matrix',
      description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
      longDescription: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence. Neo joins legendary and dangerous rebel leader Morpheus on a mission to destroy the illusion and set humanity free.',
      image: 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=The+Matrix',
      year: 1999,
      rating: 'R',
      duration: '2h 16m',
      genre: 'Sci-Fi',
      director: 'Lana Wachowski, Lilly Wachowski',
      cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss'
    },
    '2': {
      id: '2',
      title: 'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      longDescription: 'Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb\'s rare ability has made him a coveted player in this treacherous new world of corporate espionage.',
      image: 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=Inception',
      year: 2010,
      rating: 'PG-13',
      duration: '2h 28m',
      genre: 'Sci-Fi',
      director: 'Christopher Nolan',
      cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page'
    },
    '3': {
      id: '3',
      title: 'Interstellar',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      longDescription: 'Earth\'s future has been riddled by disasters, famines, and droughts. There is only one way to ensure mankind\'s survival: Interstellar travel. A newly discovered wormhole in the far reaches of our solar system allows a team of astronauts to go where no man has gone before.',
      image: 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=Interstellar',
      year: 2014,
      rating: 'PG-13',
      duration: '2h 49m',
      genre: 'Sci-Fi',
      director: 'Christopher Nolan',
      cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain'
    }
  };
  return movies[id as keyof typeof movies] || movies['1'];
};

export const MovieWatchPage = () => {
  const { id } = useParams();
  const movie = getMovieById(id || '1');

  return (
    <Container size="xl" py="xl">
      <Button 
        component={Link} 
        to="/home" 
        variant="subtle" 
        leftSection={<ArrowLeft size={16} />}
        mb="lg"
      >
        Back to Home
      </Button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Movie Poster */}
        <Paper shadow="md" p="md" radius="md">
          <Image
            src={movie.image}
            alt={movie.title}
            radius="md"
          />
        </Paper>

        {/* Movie Details */}
        <Stack gap="lg">
          <div>
            <Title order={1} mb="md">
              {movie.title}
            </Title>
            
            <Group gap="md" mb="md">
              <Badge color="red" variant="filled">
                {movie.rating}
              </Badge>
              <Text size="sm" c="dimmed">
                {movie.year} • {movie.duration} • {movie.genre}
              </Text>
            </Group>

            <Text size="lg" mb="md">
              {movie.longDescription}
            </Text>

            <Group gap="md" mb="md">
              <Text size="sm">
                <strong>Director:</strong> {movie.director}
              </Text>
              <Text size="sm">
                <strong>Cast:</strong> {movie.cast}
              </Text>
            </Group>
          </div>

          {/* Action Buttons */}
          <Group>
            <Button 
              leftSection={<PlayerPlay size={16} />}
              size="lg"
              color="red"
              variant="filled"
            >
              Play Movie
            </Button>
            
            <Button 
              leftSection={<Heart size={16} />}
              variant="outline"
              size="lg"
            >
              Add to List
            </Button>
            
            <Button 
              leftSection={<Share size={16} />}
              variant="outline"
              size="lg"
            >
              Share
            </Button>
          </Group>

          {/* Mock Video Player */}
          <Paper 
            shadow="md" 
            p="xl" 
            radius="md" 
            style={{ 
              background: '#000', 
              aspectRatio: '16/9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div style={{ textAlign: 'center', color: 'white' }}>
              <PlayerPlay size={64} />
              <Text size="lg" mt="md">
                Video Player Placeholder
              </Text>
              <Text size="sm" c="dimmed">
                Click Play to start watching
              </Text>
            </div>
          </Paper>
        </Stack>
      </div>
    </Container>
  );
};
