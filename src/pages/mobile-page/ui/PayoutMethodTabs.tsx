import { Button, Stack } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";

const TabButton = styled(Button)(({ theme }) => ({
  borderRadius: 14,
  height: 40,
  padding: "0 16px",
  minWidth: 0,
  whiteSpace: "nowrap",

  backgroundColor: "#040b11",
  color: "#fff",

  "&:hover, &:active": {
    backgroundColor: "#040b11",
  },
  "&.Mui-focusVisible, &:focus": {
    backgroundColor: "#040b11",
    outline: "none",
    boxShadow: "none",
  },

  "&.MuiButton-outlined": {
    backgroundColor: theme.palette.background.paper,
    border: "none",
    color: "#040b11",

    "&:hover, &:active": {
      backgroundColor: theme.palette.background.paper,
      border: "none",
    },
    "&.Mui-focusVisible, &:focus": {
      backgroundColor: theme.palette.background.paper,
      outline: "none",
      boxShadow: "none",
    },
  },
}));

const tabs = [
  { id: "bank", label: "Банки" },
  { id: "cash", label: "Наличные" },
  { id: "courier", label: "Курьер" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function PayoutMethodTabs() {
  const [active, setActive] = useState<TabId>("bank");

  return (
    <Stack direction="row" spacing={1}>
      {tabs.map((t) => (
        <TabButton
          key={t.id}
          variant={t.id === active ? "contained" : "outlined"}
          onClick={() => setActive(t.id)}
          disableElevation
        >
          {t.label}
        </TabButton>
      ))}
    </Stack>
  );
}
