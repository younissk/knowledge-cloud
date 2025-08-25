import {
  Card,
  Text,
  Group,
  Badge,
  Button,
  Stack,
  Tooltip,
  Skeleton,
  rem,
} from "@mantine/core";
import type { Video } from "../types/video";
import { useMemo } from "react";

/** Poster‑style card */
interface VideoCardProps {
  video: Video;
  onWatch?: (video: Video) => void;
}

export function VideoCard({ video, onWatch }: VideoCardProps) {
  const isNew = useMemo(() => {
    const days =
      (Date.now() - new Date(video.created_at).getTime()) /
      (1000 * 60 * 60 * 24);
    return days <= 14; // mark last 14 days as New
  }, [video.created_at]);

  const handleWatch = () => onWatch?.(video);

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleWatch();
    }
  };

  return (
    <Card
      withBorder
      radius="md"
      padding="lg"
      tabIndex={0}
      role="button"
      onKeyDown={onKey}
      onClick={handleWatch}
      style={{
        cursor: "pointer",
        borderColor: "var(--mantine-color-darkGray-7)",
        background: "rgba(20,20,20,0.9)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
        transition:
          "transform var(--netflix-transition, 200ms ease), box-shadow 200ms ease",
      }}
      data-testid={`video-card-${video.id}`}
    >
      {/* Poster area (lettermark + subtle gradient) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "56%", // 16:9
          borderRadius: rem(8),
          background:
            "linear-gradient(135deg, rgba(229,9,20,0.25), rgba(178,7,16,0.25)), radial-gradient(120% 120% at 100% 0%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%), #141414",
          border: "1px solid var(--mantine-color-darkGray-7)",
          overflow: "hidden",
          marginBottom: rem(12),
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
          }}
        >
          <Text
            c="white"
            fw={800}
            style={{ fontSize: rem(40), letterSpacing: -0.5 }}
          >
            {video.title?.[0]?.toUpperCase()}
          </Text>
        </div>
        {isNew && (
          <Badge
            color="netflixRed"
            variant="filled"
            style={{ position: "absolute", top: rem(8), right: rem(8) }}
          >
            New
          </Badge>
        )}
      </div>

      <Stack gap={6} style={{ transition: "inherit" }}>
        <Group justify="space-between" mb={4} wrap="nowrap" align="start">
          <Tooltip label={video.title} openDelay={300}>
            <Text fw={700} size="lg" lineClamp={2} pr="sm">
              {video.title}
            </Text>
          </Tooltip>
        </Group>

        {video.description && (
          <Text size="sm" c="dimmed" mb="xs" lineClamp={3}>
            {video.description}
          </Text>
        )}

        <Group justify="space-between" align="center" mt="xs">
          <Text size="xs" c="dimmed">
            {new Date(video.created_at).toLocaleDateString()}
          </Text>
          <Button
            variant="filled"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleWatch();
            }}
          >
            Watch now
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}

export function VideoCardSkeleton() {
  return (
    <Card
      withBorder
      radius="md"
      padding="lg"
      style={{ borderColor: "var(--mantine-color-darkGray-7)" }}
    >
      <Skeleton height={180} mb="sm" radius="sm" />
      <Skeleton height={18} width="80%" mb={6} />
      <Skeleton height={14} width="95%" mb={4} />
      <Skeleton height={14} width="60%" mb="md" />
      <Group justify="space-between" align="center">
        <Skeleton height={12} width={100} />
        <Skeleton height={32} width={96} radius="sm" />
      </Group>
    </Card>
  );
}
