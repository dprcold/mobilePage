import { Paper, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";

import { FieldRow } from "@shared/ui/FieldRow/FieldRow";
import { SaveCheckbox } from "@shared/ui/SaveCheckbox/SaveCheckbox";
import {
  RequisitesType,
  type RequisitesOption,
} from "entities/requisites/ui/RequisitesType/RequisitesType";

const Section = styled("section")({
  display: "flex",
  flexDirection: "column",
  gap: 12,
  marginTop: 18,
});

const Header = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingBottom: 8,
});

const SaveWrap = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 10,
});

const SaveText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: 14,
  lineHeight: "18px",
}));

const Card = styled(Paper)({
  padding: 8,
  borderRadius: 12,
});

const CardContent = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 8,
});

const Fields = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

type FormState = {
  type: RequisitesOption;
  cardNumber: string;
  contractNumber: string;
  fio: string;
  address: string;
};

export const RequisitesSection = () => {
  const [saveRequisites, setSaveRequisites] = useState(true);

  const [form, setForm] = useState<FormState>({
    type: "card",
    cardNumber: "",
    contractNumber: "",
    fio: "",
    address: "",
  });

  const isCard = form.type === "card";

  return (
    <Section>
      <Header>
        <Typography variant="h2">Реквизиты</Typography>

        <SaveWrap>
          <SaveText>Сохранить реквизиты</SaveText>
          <SaveCheckbox checked={saveRequisites} onChange={setSaveRequisites} />
        </SaveWrap>
      </Header>

      <Card>
        <CardContent>
          <RequisitesType value={form.type} onChange={(type) => setForm((p) => ({ ...p, type }))} />

          {isCard ? (
            <FieldRow
              label="Номер карты"
              value={form.cardNumber}
              onChange={(v) => setForm((p) => ({ ...p, cardNumber: v }))}
              variant="plain"
              readOnly
              inputMode="numeric"
            />
          ) : (
            <FieldRow
              label="Номер договора"
              value={form.contractNumber}
              onChange={(v) => setForm((p) => ({ ...p, contractNumber: v }))}
              variant="plain"
              readOnly
            />
          )}
        </CardContent>
      </Card>

      <Fields>
        <FieldRow
          label="ФИО владельца"
          value={form.fio}
          onChange={(v) => setForm((p) => ({ ...p, fio: v }))}
          readOnly
        />
        <FieldRow
          label="Адрес"
          value={form.address}
          onChange={(v) => setForm((p) => ({ ...p, address: v }))}
          readOnly
        />
      </Fields>
    </Section>
  );
};
