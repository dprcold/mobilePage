import { styled } from "@mui/material/styles";

export const BaseInput = styled("input")(({ theme }) => ({
  width: "100%",
  border: 0,
  outline: "none",
  background: "transparent",
  font: "inherit",
  color: theme.palette.text.primary,
  padding: 0,
  margin: 0,
  minWidth: 0,

  "&::placeholder": {
    color: theme.palette.text.secondary,
  },
}));
