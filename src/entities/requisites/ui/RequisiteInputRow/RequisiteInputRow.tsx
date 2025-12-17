import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, IconButton, Typography } from "@mui/material";

import { colors } from "@shared/theme/tokens";

type Props = {
  label: string;
  value?: string;
  placeholder?: string;
};

export const RequisiteInputRow = ({ label, value = "", placeholder = "" }: Props) => {
  return (
    <Box
      sx={{
        height: 56,
        px: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.surface,
        border: `1px solid ${colors.borderField}`,
        borderRadius: 14,
        boxShadow: colors.shadowCard,
      }}
    >
      <Box sx={{ minWidth: 0, flex: 1, pr: "12px" }}>
        <Typography variant="caption" sx={{ color: colors.textSecondary }}>
          {label}
        </Typography>

        <input
          value={value}
          readOnly
          placeholder={placeholder}
          style={{
            width: "100%",
            border: "none",
            outline: "none",
            background: "transparent",
            padding: 0,
            margin: 0,
            fontFamily: "inherit",
            fontSize: 16,
            lineHeight: "20px",
            color: colors.textPrimary,
          }}
        />
      </Box>

      <IconButton aria-label="edit">
        <EditOutlinedIcon />
      </IconButton>
    </Box>
  );
};
