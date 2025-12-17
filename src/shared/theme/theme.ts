import { createTheme } from "@mui/material/styles";

import { colors } from "./tokens";

export const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: colors.bg,
      paper: colors.surface,
    },
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
    },
    divider: colors.divider,
    primary: {
      main: colors.primary,
      contrastText: colors.primaryContrast,
    },
  },

  typography: {
    fontFamily: '"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',
    h1: { fontSize: 20, fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: 16, fontWeight: 700, lineHeight: 1.2 },
    body1: { fontSize: 14, lineHeight: 1.4 },
    body2: { fontSize: 13, lineHeight: 1.4 },
    caption: { fontSize: 12, lineHeight: 1.3 },
    button: { textTransform: "none", fontWeight: 500, fontSize: 14 },
  },

  shape: { borderRadius: 16 },
  spacing: 8,

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          fontFamily:
            '"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',
        },
        body: {
          fontFamily:
            '"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',
        },
        input: {
          fontFamily: "inherit",
        },
        button: {
          fontFamily: "inherit",
        },
      },
    },

    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${colors.border}`,
          boxShadow: colors.shadowCard,
          backgroundImage: "none",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          height: 40,
          paddingLeft: 14,
          paddingRight: 14,
          boxShadow: "none",
        },
        contained: { backgroundColor: colors.primary },
        outlined: { borderColor: colors.divider },
      },
    },

    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: { padding: 0 } },
    },

    MuiCheckbox: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: { padding: 0 } },
    },
  },
});
