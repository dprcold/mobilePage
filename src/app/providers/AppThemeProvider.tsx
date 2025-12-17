import { CssBaseline, ThemeProvider } from "@mui/material";
import React from "react";

import { theme } from "@shared/theme";

type Props = { children: React.ReactNode };

export function AppThemeProvider({ children }: Props) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
