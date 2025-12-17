import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import { colors } from "@shared/theme/tokens";

export type RequisitesOption = "card" | "contract";

type Props = {
  value: RequisitesOption;
  onChange: (v: RequisitesOption) => void;
  name?: string;
};

const Row = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 14,
  flexWrap: "nowrap",
  whiteSpace: "nowrap",
});

const OptionLabel = styled("label")({
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexShrink: 0,
  cursor: "pointer",
  userSelect: "none",
});

const HiddenRadio = styled("input")({
  position: "absolute",
  opacity: 0,
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
});

const LabelText = styled(Typography)({
  fontSize: 14,
  lineHeight: "20px",
  textShadow: "0.18px 0 0 currentColor, -0.18px 0 0 currentColor",
  color: colors.textPrimary,
  whiteSpace: "nowrap",
});

const SelectedDot = styled("span")({
  width: 20,
  height: 20,
  borderRadius: "50%",
  backgroundColor: colors.accentYellow,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  "&::after": {
    content: '""',
    width: 10,
    height: 10,
    borderRadius: "50%",
    backgroundColor: "#0B0B0B",
    display: "block",
  },
});

const EmptyDot = styled("span")({
  width: 20,
  height: 20,
  borderRadius: "50%",
  backgroundColor: "#FFFFFF",
  border: "2px solid #0B0B0B",
  display: "block",
  flexShrink: 0,
});

export const RequisitesType = ({ value, onChange, name = "requisitesType" }: Props) => {
  return (
    <Row role="radiogroup" aria-label="Тип реквизитов">
      <OptionLabel>
        <HiddenRadio
          type="radio"
          name={name}
          checked={value === "card"}
          onChange={() => onChange("card")}
        />
        {value === "card" ? <SelectedDot /> : <EmptyDot />}
        <LabelText>Номер карты</LabelText>
      </OptionLabel>

      <OptionLabel>
        <HiddenRadio
          type="radio"
          name={name}
          checked={value === "contract"}
          onChange={() => onChange("contract")}
        />
        {value === "contract" ? <SelectedDot /> : <EmptyDot />}
        <LabelText>Номер договора</LabelText>
      </OptionLabel>
    </Row>
  );
};
