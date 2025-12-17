import { Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";

import { AmountCard } from "./AmountCard";
import { PayoutMethodTabs } from "./PayoutMethodTabs";

import { MobileLayout } from "@shared/ui/layout";
import { RequisitesSection } from "widgets/payout/ui/RequisitesSection/RequisitesSection";

const VolumesBlock = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 6,
});

const VolumesLabelsRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const VolumesLabel = styled(Typography)({
  whiteSpace: "nowrap",
  color: "#9e9e9e",
});

const AmountsRow = styled("div")({
  display: "flex",
  gap: 4,
});

const AmountCol = styled("div")({
  flex: 1,
  minWidth: 0,
});

type ActiveCard = "give" | "get";

export function MobilePage() {
  const [activeCard, setActiveCard] = useState<ActiveCard>("give");

  return (
    <MobileLayout>
      <Stack spacing={2}>
        <Typography variant="h2">Способ вывода</Typography>
        <PayoutMethodTabs />

        <Typography variant="h2">Объемы</Typography>

        <VolumesBlock>
          <VolumesLabelsRow>
            <VolumesLabel variant="body2">Отдаете (лот 1000)</VolumesLabel>
            <VolumesLabel variant="body2">Получаете (лот 1000)</VolumesLabel>
          </VolumesLabelsRow>

          <AmountsRow>
            <AmountCol>
              <AmountCard
                currency="Ethereum, ETH"
                value="1 300.00000"
                active={activeCard === "give"}
                onActivate={() => setActiveCard("give")}
              />
            </AmountCol>

            <AmountCol>
              <AmountCard
                currency="Рубль, RUR"
                value="1 200.00"
                active={activeCard === "get"}
                onActivate={() => setActiveCard("get")}
              />
            </AmountCol>
          </AmountsRow>
        </VolumesBlock>

        <RequisitesSection />
      </Stack>
    </MobileLayout>
  );
}
