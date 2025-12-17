import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import { BaseInput } from "@shared/ui/input";

const Outer = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 8,
  minWidth: 0,
});

const FrameButton = styled("button")<{ $active?: boolean }>(({ $active }) => ({
  width: "100%",
  borderRadius: 0,
  border: "2px solid",
  borderColor: $active ? "#0D99FF" : "transparent",
  padding: 0,
  background: "transparent",
  textAlign: "left",
  cursor: "pointer",
  outline: "none",
}));

const Inner = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1),
  borderRadius: 8,
}));

const ValueRow = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 10,
});

const RoundBtn = styled(IconButton)({
  width: 24,
  height: 24,
  borderRadius: "50%",
  backgroundColor: "#f3f3f3",
  color: "#404549",
  padding: 0,

  "&:hover, &:active, &.Mui-focusVisible": {
    backgroundColor: "#f3f3f3",
  },
});

const AmountInput = styled(BaseInput)({
  textAlign: "center",
  fontWeight: 700,
  fontSize: 13,
  lineHeight: "16px",
  flex: 1,
});

type Props = {
  currency: string;
  value: string;
  active?: boolean;

  onActivate?: () => void;

  onIncrease?: () => void;
  onDecrease?: () => void;
  onValueChange?: (next: string) => void;
  readOnly?: boolean;
};

export function AmountCard({
  currency,
  value,
  active,
  onActivate,
  onIncrease,
  onDecrease,
  onValueChange,
  readOnly = true,
}: Props) {
  const canDec = Boolean(onDecrease);
  const canInc = Boolean(onIncrease);
  const canEdit = Boolean(onValueChange) && !readOnly;

  return (
    <Outer>
      <FrameButton type="button" $active={active} onClick={onActivate}>
        <Inner>
          <Stack spacing={0.5} alignItems="center">
            <Typography variant="caption" color="text.secondary">
              {currency}
            </Typography>

            <ValueRow>
              <RoundBtn
                size="small"
                aria-label="decrease"
                disableRipple
                disableFocusRipple
                onClick={onDecrease}
                tabIndex={canDec ? 0 : -1}
              >
                <RemoveRounded sx={{ fontSize: 20 }} />
              </RoundBtn>

              <AmountInput
                value={value}
                readOnly={!canEdit}
                inputMode="decimal"
                onChange={(e) => onValueChange?.(e.target.value)}
              />

              <RoundBtn
                size="small"
                aria-label="increase"
                disableRipple
                disableFocusRipple
                onClick={onIncrease}
                tabIndex={canInc ? 0 : -1}
              >
                <AddRounded sx={{ fontSize: 20 }} />
              </RoundBtn>
            </ValueRow>
          </Stack>
        </Inner>
      </FrameButton>
    </Outer>
  );
}
