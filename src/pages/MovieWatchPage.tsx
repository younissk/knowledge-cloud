import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Center,
  Container,
  Group,
  Loader,
  Paper,
  Slider,
  Text,
  Tooltip,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { getVideoById } from '../lib/supabase';
import type { Video } from '../types/video';
import {
  ArrowLeft,
  PlayerPause,
  PlayerPlay,
  Volume,
  VolumeOff,
  ArrowsMaximize,
  ArrowsMinimize,
} from 'tabler-icons-react';

/**
 * MovieWatchPage – Netflix‑style, video‑only experience
 * - Full-width responsive 16:9 player
 * - Minimal chrome, gradients, and keyboard shortcuts
 * - No extra data fetched or shown; uses only `content_url`
 */
export const MovieWatchPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideo = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const { data, error: fetchError } = await getVideoById(id);
        if (fetchError) setError(fetchError.message);
        else setVideo(data ?? null);
      } catch {
        setError('Failed to fetch video');
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  if (loading) {
    return (
      <Container size="xl" py="xl">
        <Center mih={480} bg="#000" style={{ borderRadius: 12 }}>
          <Loader size="lg" />
        </Center>
      </Container>
    );
  }

  if (error || !video) {
    return (
      <Container size="xl" py="xl">
        <Alert color="red" title="Error" mb="xl">
          {error || 'Video not found'}
        </Alert>
        <Button component={Link} to="/home" variant="subtle" leftSection={<ArrowLeft size={16} />}>Back to Home</Button>
      </Container>
    );
  }

  return (
    <Container size="xl" px="xs" py="xs">
      <CinematicPlayer src={video.content_url} title={video.title} />
    </Container>
  );
};

/**
 * CinematicPlayer – HTML5 video with custom Netflix-like controls
 */
function CinematicPlayer({ src, title }: { src: string; title?: string | null }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [controlsVisible, handlers] = useAutoHide();
  const [fullscreen, { toggle: toggleFS, close: exitFS }] = useDisclosure(false);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const formattedTime = useMemo(() => formatTime(time), [time]);
  const formattedDur = useMemo(() => formatTime(duration), [duration]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!videoRef.current) return;
      // Space / K: toggle play
      if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePlay();
      }
      // Mute
      if (e.key.toLowerCase() === 'm') toggleMute();
      // Fullscreen
      if (e.key.toLowerCase() === 'f') handleFullscreen();
      // Seek
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'l') seekBy(5);
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j') seekBy(-5);
      // Volume
      if (e.key === 'ArrowUp') changeVolume(0.05);
      if (e.key === 'ArrowDown') changeVolume(-0.05);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, muted, volume, duration]);

  // Attach media listeners
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onLoadedMeta = () => {
      setDuration(v.duration || 0);
      setReady(true);
      updateBuffered(v);
    };
    const onTime = () => {
      setTime(v.currentTime || 0);
      updateBuffered(v);
    };
    const onEnded = () => setPlaying(false);
    const onError = () => setMediaError('Unable to load or play this video.');

    v.addEventListener('loadedmetadata', onLoadedMeta);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    v.addEventListener('error', onError);

    return () => {
      v.removeEventListener('loadedmetadata', onLoadedMeta);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('error', onError);
    };
  }, []);

  // Sync mute/volume to element
  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = muted;
    videoRef.current.volume = volume;
  }, [muted, volume]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      v.play().then(() => setPlaying(true)).catch(() => setMediaError('Autoplay blocked – press play.'));
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => setMuted((m) => !m);

  const seekTo = (seconds: number) => {
    if (!videoRef.current || !duration) return;
    videoRef.current.currentTime = Math.min(Math.max(0, seconds), duration);
    setTime(videoRef.current.currentTime);
  };

  const seekBy = (delta: number) => seekTo(time + delta);

  const changeVolume = (delta: number) => setVolume((v) => clamp(v + delta, 0, 1));

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => toggleFS()).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => exitFS()).catch(() => {});
    }
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <Paper
      withBorder
      radius="md"
      p={0}
      ref={containerRef}
      onMouseMove={handlers.show}
      onMouseLeave={handlers.hide}
      style={{
        position: 'relative',
        background: '#000',
        borderColor: 'var(--mantine-color-darkGray-7)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.55)',
      }}
    >
      {/* 16:9 responsive shell */}
      <Box style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9' }}>
        {/* Video element */}
        <video
          ref={videoRef}
          src={src}
          style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#000' }}
          preload="metadata"
          playsInline
          onClick={togglePlay}
          onDoubleClick={handleFullscreen}
          aria-label={title || 'Video player'}
        />

        {/* Top gradient + back button */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              controlsVisible
                ? 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.25) 20%, rgba(0,0,0,0) 40%), linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%)'
                : 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 35%)',
            transition: 'opacity 200ms ease',
          }}
        />
        <Group style={{ position: 'absolute', top: 12, left: 12 }} gap="xs">
          <Tooltip label="Back to Home" openDelay={300}>
            <ActionIcon
              component={Link}
              to="/home"
              size="lg"
              radius="xl"
              variant="subtle"
              color="gray"
              style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <ArrowLeft size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>

        {/* Center big play/pause */}
        {!playing && ready && !mediaError && (
          <Center style={{ position: 'absolute', inset: 0 }}>
            <ActionIcon
              size={64}
              radius="xl"
              variant="filled"
              color="netflixRed"
              onClick={togglePlay}
              style={{ boxShadow: '0 12px 36px rgba(229,9,20,0.45)' }}
            >
              <PlayerPlay size={28} />
            </ActionIcon>
          </Center>
        )}
        {!ready && !mediaError && (
          <Center style={{ position: 'absolute', inset: 0 }}>
            <Loader size="lg" />
          </Center>
        )}
        {mediaError && (
          <Center style={{ position: 'absolute', inset: 0 }}>
            <Alert color="red" title="Playback error" maw={420} styles={{ body: { textAlign: 'center' } }}>
              {mediaError}
            </Alert>
          </Center>
        )}

        {/* Controls bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '12px 12px 10px',
            background: controlsVisible
              ? 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.85) 100%)'
              : 'transparent',
            opacity: controlsVisible ? 1 : 0,
            transition: 'opacity 200ms ease',
            pointerEvents: controlsVisible ? 'auto' : 'none',
          }}
        >
          {/* Progress with buffer */}
          <div style={{ position: 'relative', marginBottom: 8 }}>
            {/* Buffer bar */}
            <div
              style={{
                position: 'absolute',
                left: 12,
                right: 12,
                top: '50%',
                height: 2,
                transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.2)',
              }}
            >
              <div
                style={{
                  width: `${buffered * 100}%`,
                  height: '100%',
                  background: 'rgba(255,255,255,0.4)',
                }}
              />
            </div>
            <Slider
              value={progress}
              onChange={(val) => seekTo((val / 100) * duration)}
              label={(val) => formatTime((val / 100) * duration)}
              size="sm"
              styles={{
                thumb: { borderWidth: 2 },
                bar: { background: 'var(--mantine-color-netflixRed-5)' },
              }}
            />
          </div>

          <Group justify="space-between" wrap="nowrap">
            <Group gap="xs">
              <ActionIcon size="lg" radius="xl" variant="subtle" color="gray" onClick={togglePlay}
                style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.12)' }}>
                {playing ? <PlayerPause size={18} /> : <PlayerPlay size={18} />}
              </ActionIcon>
              <Text size="xs" c="dimmed" miw={64} ta="center">
                {formattedTime} / {formattedDur}
              </Text>
            </Group>

            <Group gap="xs">
              <Group gap={6} wrap="nowrap" align="center" style={{ width: 140 }}>
                <ActionIcon size="lg" radius="xl" variant="subtle" color="gray" onClick={toggleMute}
                  style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  {muted || volume === 0 ? <VolumeOff size={18} /> : <Volume size={18} />}
                </ActionIcon>
                <Slider
                  value={muted ? 0 : Math.round(volume * 100)}
                  onChange={(val) => {
                    const v = (val as number) / 100;
                    setVolume(v);
                    if (v > 0 && muted) setMuted(false);
                  }}
                  size="sm"
                  w={100}
                />
              </Group>

              <Tooltip label="Toggle fullscreen" openDelay={300}>
                <ActionIcon size="lg" radius="xl" variant="subtle" color="gray" onClick={handleFullscreen}
                  style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  {fullscreen ? <ArrowsMinimize size={18} /> : <ArrowsMaximize size={18} />}
                </ActionIcon>
              </Tooltip>
            </Group>
          </Group>
        </div>
      </Box>
    </Paper>
  );

  function updateBuffered(v: HTMLVideoElement) {
    try {
      if (v.buffered.length > 0 && v.duration) {
        const end = v.buffered.end(v.buffered.length - 1);
        setBuffered(clamp(end / v.duration, 0, 1));
      }
    } catch {
      // Ignore buffered read errors
    }
  }
}

/** Auto-hide controls after inactivity while playing */
function useAutoHide(timeout = 2500): [boolean, { show: () => void; hide: () => void }] {
  const [visible, setVisible] = useState(true);
  const timer = useRef<number | null>(null);

  const show = () => {
    setVisible(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setVisible(false), timeout);
  };
  const hide = () => setVisible(false);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  return [visible, { show, hide }];
}

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

function formatTime(sec: number) {
  if (!isFinite(sec)) return '0:00';
  const s = Math.floor(sec % 60);
  const m = Math.floor((sec / 60) % 60);
  const h = Math.floor(sec / 3600);
  const pad = (x: number) => String(x).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
