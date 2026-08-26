import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AppLayout } from './components/layout/AppLayout';
import {
  DashboardPage,
  DriversPage,
  FleetPage,
  RoutesPage,
  SchedulesPage,
  BookingsPage,
  FinancePage,
  SystemPage,
} from './pages';

interface AppProps {
  theme?: 'light' | 'dark';
  sidebarCollapsed?: boolean;
}

export function App({ theme = 'light', sidebarCollapsed = false }: AppProps) {
  return (
    <ThemeProvider initialTheme={theme}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout defaultCollapsed={sidebarCollapsed} />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/drivers" element={<DriversPage />} />
            <Route path="/fleet" element={<FleetPage />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/schedules" element={<SchedulesPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/system" element={<SystemPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;