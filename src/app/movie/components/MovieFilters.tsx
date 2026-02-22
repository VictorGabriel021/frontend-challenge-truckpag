import { useTranslation } from "react-i18next";

import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import NoteIcon from "@mui/icons-material/Note";
import FavoriteIcon from "@mui/icons-material/Favorite";
import GradeIcon from "@mui/icons-material/Grade";
import CloseIcon from "@mui/icons-material/Close";

import {
  InputCustom,
  CheckboxLabel,
  SelectCustom,
  Button,
} from "@/components/ui";

import { ActiveFilter, SortOption } from "../movie.type";

import {
  ContainerFilters,
  ContainerFiltersButtons,
  ContentFiltersButtons,
  MovieFiltersActivesContainer,
  MovieFiltersActivesContent,
} from "../movie.css";

interface Props {
  search: string;
  checked: boolean;
  sort: SortOption;
  filters: ActiveFilter[];

  setSearch: (v: string) => void;
  setChecked: (v: boolean) => void;
  changeSort: (v: SortOption) => void;
  toggleFilter: (f: ActiveFilter) => void;
  clearFilters: () => void;
}

export function MovieFilters({
  search,
  checked,
  sort,
  filters,
  setSearch,
  setChecked,
  changeSort,
  toggleFilter,
  clearFilters,
}: Props) {
  const { t } = useTranslation();

  const options = [
    { label: t("default"), value: "default" },
    { label: t("titleAZ"), value: "titleAZ" },
    { label: t("titleZA"), value: "titleZA" },
    { label: t("durationAsc"), value: "durationAsc" },
    { label: t("durationDesc"), value: "durationDesc" },
    { label: t("scroreHighest"), value: "scroreHighest" },
    { label: t("scoreLowest"), value: "scoreLowest" },
  ];

  function getColorActiveFilter(filter: ActiveFilter) {
    switch (filter) {
      case "favorites":
        return "danger";
      case "withNotes":
        return "info";
      case "rating":
        return "warning";
      case "watched":
        return "primary";
      default:
        return "secondary";
    }
  }

  return (
    <>
      <InputCustom
        value={search}
        onChangeValue={setSearch}
        placeholder={t("search")}
        leftIcon={<SearchIcon />}
      />

      <ContainerFilters>
        <CheckboxLabel
          label={t("synopsisSearch")}
          checked={checked}
          onChange={setChecked}
        />

        <SelectCustom
          value={sort}
          onChangeValue={changeSort}
          options={options}
        />
      </ContainerFilters>

      <ContainerFiltersButtons>
        <p>{t("filters")}:</p>

        <ContentFiltersButtons>
          <Button.Root onClick={() => toggleFilter("watched")}>
            <Button.Icon>
              <VisibilityIcon />
            </Button.Icon>
            <Button.Text>{t("watched")}</Button.Text>
          </Button.Root>

          <Button.Root color="danger" onClick={() => toggleFilter("favorites")}>
            <Button.Icon>
              <FavoriteIcon />
            </Button.Icon>
            <Button.Text>{t("favorites")}</Button.Text>
          </Button.Root>

          <Button.Root color="info" onClick={() => toggleFilter("withNotes")}>
            <Button.Icon>
              <NoteIcon />
            </Button.Icon>
            <Button.Text>{t("withNotes")}</Button.Text>
          </Button.Root>

          <Button.Root color="warning" onClick={() => toggleFilter("rating")}>
            <Button.Icon>
              <GradeIcon />
            </Button.Icon>
            <Button.Text>{t("rating")}</Button.Text>
          </Button.Root>
        </ContentFiltersButtons>

        <Button.Root variant="outlined" onClick={clearFilters}>
          <Button.Text>{t("clearFilters")}</Button.Text>
        </Button.Root>
      </ContainerFiltersButtons>

      <MovieFiltersActivesContainer>
        <span>{t("activeFilters")}:</span>

        <MovieFiltersActivesContent>
          {filters.map((filter) => {
            const key = typeof filter === "string" ? filter : filter.sort;
            const label =
              typeof filter === "string"
                ? t(filter)
                : `${t("sortedBy")}: ${t(filter.sort)}`;

            return (
              <Button.Root
                key={key}
                variant="outlined"
                color={getColorActiveFilter(filter)}
                onClick={() => toggleFilter(filter)}
              >
                <Button.Text>{label}</Button.Text>
                <Button.Icon>
                  <CloseIcon fontSize="small" />
                </Button.Icon>
              </Button.Root>
            );
          })}
        </MovieFiltersActivesContent>
      </MovieFiltersActivesContainer>
    </>
  );
}
