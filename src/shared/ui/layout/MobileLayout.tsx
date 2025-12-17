import { Box } from "@mui/material";
import React from "react";

interface Props {
  children: React.ReactNode;
}

export function MobileLayout({ children }: Props) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        px: 1.25,
        py: 1.25,
      }}
    >
      <Box sx={{ width: "clamp(320px, 100vw, 600px)" }}>{children}</Box>
    </Box>
  );
}
