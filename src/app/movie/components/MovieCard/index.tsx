import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Movie } from "../../movie.model";

import {
  Actions,
  Card,
  Content,
  Info,
  MarkedFavorite,
  MarkedNote,
  MarkedRight,
  MarkedStar,
  MarkedWatched,
  Meta,
  NoteDescription,
  NotRated,
  Poster,
  PosterActions,
  PosterWrapper,
  RatingSpan,
  RatingRow,
  RatedContainer,
  Title,
} from "./styles";

import VisibilityIcon from "@mui/icons-material/Visibility";
import NoteIcon from "@mui/icons-material/Note";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import GradeIcon from "@mui/icons-material/Grade";

import { Button, ReadMore } from "@/components/ui";
import { DialogSlide } from "@/components/ui/Modal";
import { Highlight } from "@/components/ui/Highlight";

import { Rating, TextareaAutosize } from "@mui/material";

import { useMovieStore } from "@/stores/movie.store";

import { showToast } from "@/lib/toasty";

interface MovieCardProps {
  movies: Movie;
  search: string;
}

export function MovieCard({ movies, search }: MovieCardProps) {
  const { t } = useTranslation();
  const movieState = useMovieStore((s) => s.movies[movies.id]);
  const { toggleFavorite, toggleWatched, deleteNote, saveNote } =
    useMovieStore();

  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [note, setNote] = useState(movieState?.note ?? "");
  const [rating, setRating] = useState(movieState?.rating ?? 1);
  const isEditingNote = !!movieState?.note;

  function handleSave() {
    saveNote(movies.id, note, rating);
    setOpen(false);

    showToast(t("notedSaved"), "success");
  }

  function handleDeleteNote() {
    setRating(1);
    setNote("");
    deleteNote(movies?.id);
    setOpenDelete(false);
  }

  function formatMinutes(min: number) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${h}h ${m}m`;
  }

  function toggleFavoriteHandler() {
    if (movieState?.favorite) {
      showToast(t("removedFromFavorites"), "error");
    } else {
      showToast(t("addedToFavorites"), "success");
    }
    toggleFavorite(movies.id);
  }

  function toggleWatchedHandler() {
    if (movieState?.favorite) {
      showToast(t("markedAsUnWatched"), "error");
    } else {
      showToast(t("markedAsWatched"), "success");
    }
    toggleWatched(movies.id);
  }

  const DialogDeleteDote = () => {
    return (
      <DialogSlide.Root open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogSlide.Title>{t("deleteNoteTitle")}</DialogSlide.Title>
        <DialogSlide.Content>{t("deleteNoteMessage")}</DialogSlide.Content>

        <DialogSlide.Actions>
          <Button.Root onClick={() => setOpenDelete(false)}>Cancel</Button.Root>
          <Button.Root color="danger" onClick={() => handleDeleteNote()}>
            Delete
          </Button.Root>
        </DialogSlide.Actions>
      </DialogSlide.Root>
    );
  };

  const DialogUpdateNote = () => {
    return (
      <DialogSlide.Root open={open} onClose={() => setOpen(false)}>
        <DialogSlide.Title>
          {isEditingNote ? t("editNoteTitle") : t("addNoteTitle")}{" "}
          {movies.title}
        </DialogSlide.Title>

        <DialogSlide.Content>
          <p>{t("yourRating")}:</p>
          <Rating value={rating} onChange={(_, v) => setRating(v ?? 1)} />

          <p>{t("yourNotes")}:</p>
          <TextareaAutosize
            value={note}
            onChange={(e) => setNote(e.target.value)}
            minRows={4}
            style={{ width: "100%" }}
          />
        </DialogSlide.Content>

        <DialogSlide.Actions>
          <Button.Root color="danger" onClick={() => setOpen(false)}>
            {t("cancel")}
          </Button.Root>
          <Button.Root onClick={handleSave} disabled={!note?.trim()}>
            {t("saveNotes")}
          </Button.Root>
        </DialogSlide.Actions>
      </DialogSlide.Root>
    );
  };

  return (
    <Card>
      {DialogUpdateNote()}
      {DialogDeleteDote()}

      {movieState?.favorite && (
        <MarkedFavorite>
          <FavoriteIcon fontSize="small" />
          Favorite
        </MarkedFavorite>
      )}

      <MarkedRight>
        {movieState?.watched && (
          <MarkedWatched>
            <VisibilityIcon fontSize="small" />
            Watched
          </MarkedWatched>
        )}
        {movieState?.note && (
          <MarkedNote>
            <NoteIcon fontSize="small" />
            Notes
          </MarkedNote>
        )}
        {movieState?.rating > 0 && (
          <MarkedStar>
            <GradeIcon fontSize="small" />
            {movieState?.rating || 0}/5
          </MarkedStar>
        )}
      </MarkedRight>

      <PosterWrapper>
        <Poster src={movies.image} alt={movies.title} />
        <PosterActions />
      </PosterWrapper>

      <Content>
        <Title>
          <Highlight text={movies.title} search={search} />
        </Title>

        <Meta>
          {movies.release_date} • {formatMinutes(+movies.running_time)}
        </Meta>

        <RatingRow>
          <GradeIcon color="warning" fontSize="small" />
          <RatingSpan>{movies.rt_score}%</RatingSpan>

          <RatedContainer>
            {movieState?.rating > 0 &&
              [...Array(movieState?.rating)].map((_, index) => (
                <GradeIcon
                  key={`GradeIcon ${index}`}
                  color="warning"
                  fontSize="small"
                />
              ))}
            {movieState?.rating === 0 && <NotRated>{t("notRated")}</NotRated>}
          </RatedContainer>
        </RatingRow>

        <ReadMore text={movies.description} search={search} />

        <Info>
          <p>
            <strong>{t("director")}:</strong> {movies.director}
          </p>
          <p>
            <strong>{t("producer")}:</strong> {movies.producer}
          </p>
        </Info>

        {movieState?.note && (
          <NoteDescription>
            {t("yourNotes")}:{" "}
            {movieState.note.length > 100
              ? `${movieState.note.slice(0, 100)}...`
              : movieState.note}
          </NoteDescription>
        )}
      </Content>

      <Actions>
        <Button.Root
          variant={movieState?.watched ? "contained" : "outlined"}
          onClick={() => toggleWatchedHandler()}
        >
          <Button.Icon>
            <VisibilityIcon />
          </Button.Icon>
          <Button.Text>{t("markWatched")}</Button.Text>
        </Button.Root>

        <Button.Root
          variant={movieState?.favorite ? "contained" : "outlined"}
          color="danger"
          onClick={() => toggleFavoriteHandler()}
        >
          <Button.Icon>
            <FavoriteIcon />
          </Button.Icon>
          <Button.Text>{t("addFavorite")}</Button.Text>
        </Button.Root>

        <Button.Root
          variant={movieState?.note ? "contained" : "outlined"}
          color="info"
          onClick={() => setOpen(true)}
        >
          <Button.Icon>
            <NoteIcon />
          </Button.Icon>
          <Button.Text>
            {isEditingNote ? t("editNotes") : t("addNotes")}
          </Button.Text>
        </Button.Root>

        {isEditingNote && (
          <Button.Root
            variant="contained"
            color="danger"
            onClick={() => setOpenDelete(true)}
          >
            <Button.Icon>
              <DeleteIcon />
            </Button.Icon>
            <Button.Text>{t("deleteNotes")}</Button.Text>
          </Button.Root>
        )}
      </Actions>
    </Card>
  );
}
