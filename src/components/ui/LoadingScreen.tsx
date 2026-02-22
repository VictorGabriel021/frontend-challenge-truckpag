import { Box, CircularProgress } from "@mui/material";

export function LoadingScreen() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="70vh"
    >
      <CircularProgress size={100} />
    </Box>
  );
}
