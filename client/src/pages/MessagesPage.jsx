import { useCallback, useEffect, useState } from 'react';
import { Container, Pagination, Paper, Stack, Typography } from '@mui/material';
import { getMessages } from '../services/api.js';
import { MessageList } from '../components/MessageList.jsx';

const PAGE_SIZE = 10;

export default function MessagesPage() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ messages: [], pagination: { totalPages: 0 } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMessages = useCallback(async (currentPage) => {
    setLoading(true);
    setError('');
    try {
      setResult(await getMessages(currentPage, PAGE_SIZE));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages(page);
  }, [page, loadMessages]);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography component="h1" variant="h3" sx={{ fontSize: { xs: '2rem', sm: '2.6rem' } }}>Messages</Typography>
        <Typography color="text.secondary">Notes from visitors, newest first.</Typography>
      </Stack>
      <Paper elevation={0} sx={{ p: { xs: 1.5, sm: 2.5 }, border: '1px solid', borderColor: 'divider' }}>
        <MessageList messages={result.messages} loading={loading} error={error} />
      </Paper>
      {!loading && result.pagination.totalPages > 1 && (
        <Pagination
          count={result.pagination.totalPages}
          page={page}
          onChange={(_, selectedPage) => setPage(selectedPage)}
          color="primary"
          aria-label="Messages pages"
          sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}
        />
      )}
    </Container>
  );
}
