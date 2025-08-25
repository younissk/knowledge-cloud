import { createTheme, type MantineColorsTuple } from "@mantine/core";

/**
 * Mantine theme – Netflix-inspired
 * - Deep blacks, punchy reds, subtle glassy cards
 * - Strong focus states and hover motion
 * - Works best with <MantineProvider forceColorScheme="dark" theme={theme}>
 */

// Brand red (Netflix-like)
const netflixRed: MantineColorsTuple = [
  "#ffe6e7",
  "#ffb3b6",
  "#ff8088",
  "#ff4d59",
  "#ff1a2a",
  "#e50914", // brand base
  "#cc0812",
  "#b20710",
  "#99060e",
  "#7f050c",
];

// Neutral dark grays for backgrounds & borders
const darkGray: MantineColorsTuple = [
  "#f8f9fa",
  "#e9ecef",
  "#dee2e6",
  "#ced4da",
  "#adb5bd",
  "#6c757d",
  "#495057",
  "#2a2a2a",
  "#1a1a1a",
  "#141414", // primary app background
];

export const theme = createTheme({
  primaryColor: "netflixRed",
  primaryShade: { light: 5, dark: 5 },
  colors: {
    netflixRed,
    darkGray,
  },
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontFamilyMonospace: "Monaco, Courier, monospace",
  headings: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: "700",
    sizes: {
      h1: { fontSize: "2.5rem", lineHeight: "1.15" },
      h2: { fontSize: "2rem", lineHeight: "1.2" },
      h3: { fontSize: "1.5rem", lineHeight: "1.25" },
      h4: { fontSize: "1.25rem", lineHeight: "1.3" },
      h5: { fontSize: "1.125rem", lineHeight: "1.35" },
      h6: { fontSize: "1rem", lineHeight: "1.4" },
    },
  },
  defaultRadius: "md",
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.25rem",
    xl: "2rem",
  },
  shadows: {
    xs: "0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)",
    sm: "0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)",
    md: "0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23)",
    lg: "0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22)",
    xl: "0 19px 38px rgba(0, 0, 0, 0.30), 0 15px 12px rgba(0, 0, 0, 0.22)",
  },
  /**
   * Component theming
   */
  components: {
    Button: {
      defaultProps: {
        radius: "md",
        size: "md",
        fw: 600,
      },
      styles: () => ({
        root: {
          transition:
            "transform 120ms ease, box-shadow 200ms ease, background 200ms ease, border-color 200ms ease",
          // Filled variant – bold red pill
          '&[data-variant="filled"]': {
            backgroundColor: "var(--mantine-color-netflixRed-5)",
            border: "1px solid var(--mantine-color-netflixRed-6)",
            color: "white",
            boxShadow: "0 8px 24px rgba(229, 9, 20, 0.25)",
            "&:hover": {
              backgroundColor: "var(--mantine-color-netflixRed-4)",
              transform: "translateY(-1px)",
              boxShadow: "0 10px 28px rgba(229, 9, 20, 0.35)",
            },
            "&:active": {
              transform: "translateY(0)",
              boxShadow: "0 6px 18px rgba(229, 9, 20, 0.25)",
            },
          },
          // Outline variant – minimal red ring
          '&[data-variant="outline"]': {
            backgroundColor: "transparent",
            border: "1px solid var(--mantine-color-darkGray-7)",
            color: "var(--mantine-color-netflixRed-5)",
            "&:hover": {
              borderColor: "var(--mantine-color-netflixRed-5)",
              backgroundColor: "rgba(229, 9, 20, 0.08)",
            },
          },
          // Subtle/Light variant – soft hover
          '&[data-variant="light"], &[data-variant="subtle"]': {
            backgroundColor: "rgba(229, 9, 20, 0.08)",
            color: "var(--mantine-color-netflixRed-5)",
            "&:hover": {
              backgroundColor: "rgba(229, 9, 20, 0.14)",
            },
          },
        },
      }),
    },

    Card: {
      defaultProps: {
        radius: "md",
        withBorder: false,
        padding: "md",
      },
      styles: () => ({
        root: {
          background: "rgba(20, 20, 20, 0.9)", // #141414 with slight glass
          border: "1px solid var(--mantine-color-darkGray-7)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
          transition:
            "transform var(--netflix-transition), box-shadow var(--netflix-transition)",
          transform: "translateZ(0)",
          willChange: "transform",
          "&:hover": {
            transform: "scale(1.03)",
            boxShadow: "0 14px 40px rgba(0, 0, 0, 0.55)",
          },
        },
      }),
    },

    Header: {
      styles: {
        root: {
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(20,20,20,0.9) 60%, rgba(20,20,20,0.6) 100%)",
          borderBottom: "1px solid var(--mantine-color-darkGray-7)",
          backdropFilter: "saturate(120%) blur(8px)",
        },
      },
    },

    AppShell: {
      styles: {
        main: {
          backgroundColor: "var(--mantine-color-darkGray-9)", // #141414
          color: "var(--mantine-color-gray-1)",
        },
      },
    },

    Anchor: {
      styles: {
        root: {
          color: "var(--mantine-color-netflixRed-5)",
          textUnderlineOffset: "2px",
          "&:hover": { color: "var(--mantine-color-netflixRed-4)" },
        },
      },
    },

    TextInput: {
      styles: {
        input: {
          backgroundColor: "var(--mantine-color-darkGray-9)",
          border: "1px solid var(--mantine-color-darkGray-7)",
          color: "#fff",
          "&[data-focused]": {
            borderColor: "var(--mantine-color-netflixRed-5)",
            boxShadow: "0 0 0 3px rgba(229, 9, 20, 0.25)",
          },
        },
      },
    },

    PasswordInput: {
      styles: {
        input: {
          backgroundColor: "var(--mantine-color-darkGray-9)",
          border: "1px solid var(--mantine-color-darkGray-7)",
          color: "#fff",
          "&[data-focused]": {
            borderColor: "var(--mantine-color-netflixRed-5)",
            boxShadow: "0 0 0 3px rgba(229, 9, 20, 0.25)",
          },
        },
      },
    },

    Select: {
      styles: {
        input: {
          backgroundColor: "var(--mantine-color-darkGray-9)",
          border: "1px solid var(--mantine-color-darkGray-7)",
          color: "#fff",
          "&[data-focused]": {
            borderColor: "var(--mantine-color-netflixRed-5)",
            boxShadow: "0 0 0 3px rgba(229, 9, 20, 0.25)",
          },
        },
        dropdown: {
          backgroundColor: "rgba(20,20,20,0.98)",
          border: "1px solid var(--mantine-color-darkGray-7)",
        },
      },
    },

    Modal: {
      defaultProps: {
        overlayProps: { blur: 6, opacity: 0.85 },
        centered: true,
        radius: "md",
      },
      styles: {
        header: { borderBottom: "1px solid var(--mantine-color-darkGray-7)" },
        body: { backgroundColor: "var(--mantine-color-darkGray-9)" },
        content: {
          backgroundColor: "var(--mantine-color-darkGray-9)",
          border: "1px solid var(--mantine-color-darkGray-7)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
        },
      },
    },

    Menu: {
      styles: {
        dropdown: {
          backgroundColor: "rgba(20,20,20,0.98)",
          border: "1px solid var(--mantine-color-darkGray-7)",
          boxShadow: "0 18px 48px rgba(0,0,0,0.5)",
        },
        item: {
          "&[data-hovered]": {
            backgroundColor: "rgba(229, 9, 20, 0.08)",
          },
        },
      },
    },

    Tabs: {
      styles: {
        tab: {
          "&[data-active]": {
            color: "var(--mantine-color-netflixRed-5)",
          },
        },
        list: {
          borderBottom: "1px solid var(--mantine-color-darkGray-7)",
        },
        tabLabel: { fontWeight: 600 },
        tabIndicator: {
          backgroundColor: "var(--mantine-color-netflixRed-5)",
        },
      },
    },

    Tooltip: {
      defaultProps: { withArrow: true },
      styles: {
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.9)",
          border: "1px solid var(--mantine-color-darkGray-7)",
        },
      },
    },

    Skeleton: {
      styles: {
        root: {
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.06) 37%, rgba(255,255,255,0.03) 63%)",
          backgroundSize: "400% 100%",
          animation: "netflix-shimmer 1.4s ease infinite",
        },
      },
    },
  },

  /**
   * Custom properties available via theme.other
   */
  other: {
    netflixGradient: "linear-gradient(135deg, #e50914 0%, #b20710 100%)",
    cardHoverTransform: "scale(1.03)",
    transitionDuration: "200ms",
  },
});

// Optional: Export default as well for convenience
export default theme;

// Global CSS you can place once in your app (e.g., in a CSS file):
// :root {
//   --netflix-transition: 200ms ease;
// }
// @keyframes netflix-shimmer {
//   0% { background-position: 100% 0; }
//   100% { background-position: 0 0; }
// }
