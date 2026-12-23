import { Alert, Box, Card, CardContent, Stack, Typography } from '@mui/material';

export function MessageList({ messages, loading, error }) {
  if (loading) {
    return <Box role="status" aria-live="polite" sx={{ py: 4, textAlign: 'center' }}><Typography color="text.secondary">Loading messages…</Typography></Box>;
  }

  if (error) {
    return <Alert severity="error" role="alert">{error}</Alert>;
  }

  if (messages.length === 0) {
    return (
      <Box sx={{ py: 5, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>No messages yet</Typography>
        <Typography color="text.secondary">Be the first to leave a note in our guestbook.</Typography>
      </Box>
    );
  }

  return (
    <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {messages.map((entry) => (
        <li key={entry.id}>
          <Card variant="outlined" sx={{ borderColor: 'rgba(23,36,58,0.12)' }}>
            <CardContent sx={{ '&:last-child': { pb: 2.25 } }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={0.75} sx={{ mb: 1 }}>
                <Typography variant="subtitle1" fontWeight={700}>{entry.name}</Typography>
                <Typography component="time" dateTime={new Date(entry.created_at).toISOString()} variant="body2" color="text.secondary">
                  {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(entry.created_at))}
                </Typography>
              </Stack>
              <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{entry.message}</Typography>
            </CardContent>
          </Card>
        </li>
      ))}
    </Stack>
  );
}
