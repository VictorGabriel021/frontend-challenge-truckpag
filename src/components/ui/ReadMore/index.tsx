import { useState } from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { Description, ReadMoreContainer, Container } from "./styles";

import { useTranslation } from "react-i18next";

import { Highlight } from "../Highlight";

interface IReadMoreProps {
  text: string;
  search: string;
}

export function ReadMore({ text, search }: IReadMoreProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  return (
    <Container>
      <Description $expanded={`${expanded}`}>
        <Highlight text={text} search={search} />
      </Description>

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
