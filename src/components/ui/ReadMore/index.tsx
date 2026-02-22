import { useState } from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { Description, ReadMoreContainer, Container } from "./styles";

import { useTranslation } from "react-i18next";

export function ReadMore({ text }: { text: string }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  return (
    <Container>
      <Description expanded={expanded}>{text}</Description>

      <ReadMoreContainer onClick={() => setExpanded(!expanded)}>
        {expanded ? (
          <KeyboardArrowUpIcon fontSize="small" />
        ) : (
          <KeyboardArrowDownIcon fontSize="small" />
        )}
        {expanded ? t("showLess") : t("readMore")}
      </ReadMoreContainer>
    </Container>
  );
}
