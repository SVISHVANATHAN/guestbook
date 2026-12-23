import { Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Stack spacing={2} alignItems="flex-start">
        <Typography component="h1" variant="h3">Page not found</Typography>
        <Typography color="text.secondary">That page does not exist. Try heading back to the guestbook.</Typography>
        <Button component={RouterLink} to="/" variant="contained">Go home</Button>
      </Stack>
    </Container>
  );
}
