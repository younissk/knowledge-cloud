import {
  Alert,
  Button,
  Container,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  rem,
} from "@mantine/core";
import { useNavigate } from "react-router";
import { getVideos } from "../lib/supabase";
import type { Video } from "../types/video";
import { VideoCard, VideoCardSkeleton } from "../components/VideoCard";
import { useState, useEffect, useMemo } from "react";

/**
 * HomePage – Netflix‑style revamp
 * - Dark hero with gradient
 * - Poster‑like cards with hover motion
 * - Skeletons while loading
 * - No additional data fetched – purely presentational
 */

export const HomePage = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: fetchError } = await getVideos();
      if (fetchError) {
        setError(fetchError.message);
      } else if (data) {
        setVideos(data);
      }
    } catch {
      setError("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleWatch = (video: Video) => {
    navigate(`/movie/${video.id}`);
  };

  const videosSorted = useMemo(() => {
    return [...videos].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, [videos]);

  return (
    <Container size="xl" py="xl">
      <Hero />

      {loading ? (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {Array.from({ length: 6 }).map((_, i) => (
            <VideoCardSkeleton key={`skeleton-${i}`} />
          ))}
        </SimpleGrid>
      ) : error ? (
        <Alert color="red" title="Error" mb="xl">
          <Stack gap="sm">
            <Text>{error}</Text>
            <Button variant="outline" onClick={fetchVideos}>
              Try again
            </Button>
          </Stack>
        </Alert>
      ) : videosSorted.length === 0 ? (
        <Paper
          p="xl"
          radius="md"
          withBorder
          style={{
            background: "rgba(20,20,20,0.6)",
            borderColor: "var(--mantine-color-darkGray-7)",
          }}
        >
          <Stack align="center" gap="xs">
            <Text c="dimmed" size="lg">
              No videos available yet.
            </Text>
          </Stack>
        </Paper>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {videosSorted.map((video) => (
            <VideoCard key={video.id} video={video} onWatch={handleWatch} />
          ))}
        </SimpleGrid>
      )}
    </Container>
  );
};

/** Hero section (no extra data, purely visual) */
const Hero = () => {
  return (
    <Paper
      radius="lg"
      p="xl"
      mb="xl"
      style={{
        background:
          "linear-gradient(135deg, rgba(229,9,20,0.85) 0%, rgba(178,7,16,0.85) 60%, rgba(0,0,0,0.85) 100%)",
        border: "1px solid var(--mantine-color-darkGray-7)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Stack gap={4}>
        <Title order={1} c="white" fw={800} style={{ letterSpacing: -0.5 }}>
          Knowledge Videos
        </Title>
        <Text c="white" opacity={0.85} size="sm">
          Watch concise lessons and deepen your understanding.
        </Text>
      </Stack>
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: rem(-80),
          bottom: rem(-80),
          width: rem(300),
          height: rem(300),
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.08), transparent 70%)",
          transform: "rotate(15deg)",
          pointerEvents: "none",
        }}
      />
    </Paper>
  );
};
