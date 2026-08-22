import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import TabNav from './components/layout/TabNav';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import InputsPage from './pages/InputsPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <>
                    <TabNav />
                    <main className="app__main">
                      <Routes>
                        <Route path="/" element={<Navigate to="/inputs" replace />} />
                        <Route path="/inputs" element={<InputsPage />} />
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/dashboard/:category" element={<DashboardPage />} />
                      </Routes>
                    </main>
                  </>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
