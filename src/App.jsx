import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import TabNav from './components/layout/TabNav';
import InputsPage from './pages/InputsPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <TabNav />
        <main className="app__main">
          <Routes>
            <Route path="/" element={<Navigate to="/inputs" replace />} />
            <Route path="/inputs" element={<InputsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/:category" element={<DashboardPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
