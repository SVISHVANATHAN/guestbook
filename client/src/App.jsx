import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import AppLayout from './components/AppLayout.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const MessagesPage = lazy(() => import('./pages/MessagesPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function PageLoading() {
  return <Box role="status" aria-label="Loading page" sx={{ display: 'grid', minHeight: 240, placeItems: 'center' }}><CircularProgress /></Box>;
}

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
