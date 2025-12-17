import { Checkbox } from "@mui/material";
import { styled } from "@mui/material/styles";

import { colors } from "@shared/theme/tokens";

const BaseBox = styled("span")({
  width: 18,
  height: 18,
  borderRadius: 4,
  display: "inline-block",
  position: "relative",
  boxSizing: "border-box",
});

const UncheckedIcon = styled(BaseBox)({
  backgroundColor: "#FFFFFF",
  border: `1px solid ${colors.borderField}`,
});

const CheckedIcon = styled(BaseBox)({
  backgroundColor: colors.accentYellow,
  border: `1px solid ${colors.borderField}`,
  "&::after": {
    content: '"✓"',
    position: "absolute",
    inset: 0,
    display: "grid",
    placeItems: "center",
    color: "#0B0B0B",
    fontSize: 14,
    lineHeight: "18px",
    fontWeight: 700,
  },
});

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export const SaveCheckbox = ({ checked, onChange }: Props) => {
  return (
    <Checkbox
      checked={checked}
      onChange={(_, next) => onChange(next)}
      icon={<UncheckedIcon />}
      checkedIcon={<CheckedIcon />}
      disableRipple
    />
  );
};
