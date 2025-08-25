import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  Box,
  Container,
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Stack,
  Alert,
  Group,
  Divider,
  Anchor,
  Checkbox,
  LoadingOverlay,
  BackgroundImage,
  Overlay,
} from "@mantine/core";
import { useAuth } from "../contexts/AuthContext";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState(""); // only used in Sign Up
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  // Autofocus email on mount / mode switch for quicker entry
  useEffect(() => {
    emailRef.current?.focus();
  }, [isSignUp]);

  const emailError = useMemo(() => {
    if (!email) return null;
    const ok = /^\S+@\S+\.\S+$/.test(email.trim());
    return ok ? null : "Please enter a valid email address";
  }, [email]);

  const passwordError = useMemo(() => {
    if (!password) return null;
    return password.length >= 6
      ? null
      : "Password must be at least 6 characters";
  }, [password]);

  const confirmError = useMemo(() => {
    if (!isSignUp) return null;
    if (!confirm) return null;
    return confirm === password ? null : "Passwords do not match";
  }, [confirm, password, isSignUp]);

  const canSubmit =
    !loading &&
    email &&
    password &&
    !emailError &&
    !passwordError &&
    (!isSignUp || (confirm && !confirmError));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // quick client-side guardrails
    if (!canSubmit) {
      // move focus to the first offending field
      if (!email || emailError) emailRef.current?.focus();
      else if (!password || passwordError) passwordRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const trimmedEmail = email.trim().toLowerCase();

      const result = isSignUp
        ? await signup(trimmedEmail, password)
        : await login(trimmedEmail, password);

      if (result?.success) {
        // optional: persist remember-me hint in localStorage for your auth layer
        try {
          localStorage.setItem("kf_remember_me", remember ? "1" : "0");
        } catch {
          /* do nothing */
        }
        navigate("/home");
      } else {
        setError(result?.error || "Authentication failed");
      }
    } catch {
      setError("An error occurred during authentication");
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp((v) => !v);
    setError("");
    setPassword("");
    setConfirm("");
    // focus will jump to email via useEffect
  };

  return (
    <Box component="section" mih="100dvh" bg="black">
      {/* Background: use your hero or keep gradient-only if no image available */}
      <BackgroundImage
        src="/images/knowledgeflix-hero.jpg" // replace with your asset or keep as is
        mih="100dvh"
        styles={{
          root: {
            backgroundColor: "#000", // fallback if image missing
            backgroundSize: "cover",
            backgroundPosition: "center",
          },
        }}
      >
        {/* Cinematic dark gradient overlay */}
        <Overlay
          gradient="linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.85) 100%)"
          zIndex={0}
        />

        <Container size={420} py="xl">
          <Box ta="center" mb="md">
            <Title
              order={1}
              fz={28}
              fw={800}
              c="red"
              // Feel free to swap for a logo image if you have one
              style={{ letterSpacing: 0.5 }}
            >
              KnowledgeFlix
            </Title>
            <Text c="gray.4" fz="sm" mt={4}>
              {isSignUp
                ? "Create your account to start learning"
                : "Sign in to continue your journey"}
            </Text>
          </Box>

          <Paper
            p="lg"
            radius="lg"
            withBorder={false}
            style={{
              background: "rgba(0,0,0,0.72)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            }}
          >
            <LoadingOverlay
              visible={loading}
              zIndex={10}
              overlayProps={{ blur: 2, radius: "lg", backgroundOpacity: 0.15 }}
            />

            <form onSubmit={handleSubmit} noValidate>
              <Stack gap="md">
                <TextInput
                  ref={emailRef}
                  label="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.currentTarget.value)}
                  required
                  type="email"
                  autoComplete="email"
                  withAsterisk
                  error={emailError}
                  variant="filled"
                  styles={{
                    input: { backgroundColor: "rgba(255,255,255,0.06)" },
                  }}
                />

                <PasswordInput
                  ref={passwordRef}
                  label={isSignUp ? "Create password" : "Password"}
                  placeholder={
                    isSignUp ? "At least 6 characters" : "Your password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.currentTarget.value)}
                  required
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  withAsterisk
                  error={passwordError}
                  variant="filled"
                  styles={{
                    input: { backgroundColor: "rgba(255,255,255,0.06)" },
                  }}
                />

                {isSignUp && (
                  <PasswordInput
                    label="Confirm password"
                    placeholder="Re-enter password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.currentTarget.value)}
                    required
                    autoComplete="new-password"
                    withAsterisk
                    error={confirmError}
                    variant="filled"
                    styles={{
                      input: { backgroundColor: "rgba(255,255,255,0.06)" },
                    }}
                  />
                )}

                {!isSignUp && (
                  <Group justify="space-between" mt={-8}>
                    <Checkbox
                      label="Remember me"
                      checked={remember}
                      onChange={(e) => setRemember(e.currentTarget.checked)}
                    />
                    <Anchor
                      size="sm"
                      onClick={() => navigate("/reset-password")}
                      c="gray.3"
                      style={{ cursor: "pointer" }}
                    >
                      Forgot password?
                    </Anchor>
                  </Group>
                )}

                {error && (
                  <Alert
                    color="red"
                    title="Authentication error"
                    aria-live="polite"
                  >
                    {error}
                  </Alert>
                )}

                <Button
                  type="submit"
                  size="md"
                  fullWidth
                  disabled={!canSubmit}
                  // Use your theme's primary; Netflix feel if theme.primaryColor='red'
                  variant="filled"
                >
                  {isSignUp ? "Create account" : "Sign in"}
                </Button>
              </Stack>
            </form>

            <Divider my="md" label="or" labelPosition="center" />

            <Group justify="center" gap="xs">
              <Text size="sm" c="gray.4">
                {isSignUp
                  ? "Already have an account?"
                  : "New to KnowledgeFlix?"}
              </Text>
              <Button
                variant="subtle"
                size="sm"
                onClick={toggleMode}
                disabled={loading}
              >
                {isSignUp ? "Sign in" : "Sign up now"}
              </Button>
            </Group>
          </Paper>

          <Text ta="center" mt="md" size="xs" c="gray.5">
            By continuing, you agree to our Terms of Use and Privacy Policy.
          </Text>
        </Container>
      </BackgroundImage>
    </Box>
  );
};
