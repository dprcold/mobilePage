import BorderColorOutlinedIcon from "@mui/icons-material/DriveFileRenameOutlineOutlined";
import { Paper, IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";

import { colors } from "@shared/theme/tokens";

const Root = styled(Paper)({
  height: 56,
  padding: "0 16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderRadius: 8,
  border: `1px solid ${colors.borderField}`,
  boxShadow: colors.shadowCard,
});

const PlainRoot = styled("div")({
  height: 44,
  padding: "0 2px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

const Input = styled("input")({
  width: "100%",
  border: "none",
  outline: "none",
  background: "transparent",
  padding: 0,
  margin: 0,
  fontFamily: "inherit",
  fontSize: 18,
  lineHeight: "22px",
  color: colors.textPrimary,
  fontWeight: 500,

  "&::placeholder": {
    color: "#040b11",
  },
});

const Left = styled("div")({
  flex: 1,
  minWidth: 0,
  paddingRight: 12,
});

const EditIcon = styled(BorderColorOutlinedIcon)({
  fontSize: 21,
  color: "#141a20",
});

type Props = {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  variant?: "outlined" | "plain";
  readOnly?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
};

export const FieldRow = ({
  label,
  value = "",
  onChange,
  variant = "outlined",
  readOnly = true,
  inputMode,
}: Props) => {
  const Container = variant === "plain" ? PlainRoot : Root;

  return (
    <Container>
      <Left>
        <Input
          value={value}
          placeholder={label}
          readOnly={readOnly}
          inputMode={inputMode}
          onChange={(e) => onChange?.(e.target.value)}
        />
      </Left>

      <IconButton aria-label="edit" tabIndex={-1}>
        <EditIcon />
      </IconButton>
    </Container>
  );
};
