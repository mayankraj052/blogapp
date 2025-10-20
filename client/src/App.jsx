import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import UploadPage from './pages/UploadPage';
import GalleryPage from './pages/GalleryPage';
import PhotoDetailPage from './pages/PhotoDetailPage';
import { useState } from 'react';
import PrivateRoute from './routes/PrivateRoute';

export default function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type) => setToast({ message, type });
  const closeToast = () => setToast(null);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen">
          {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}

          <Header />

          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/login" element={<LoginPage showToast={showToast} />} />
            <Route path="/signup" element={<SignupPage showToast={showToast} />} />

            <Route
              path="/upload"
              element={
                <PrivateRoute>
                  <UploadPage showToast={showToast} />
                </PrivateRoute>
              }
            />

            <Route path="/gallery" element={<GalleryPage showToast={showToast} />} />

            <Route path="/photos/:id" element={<PhotoDetailPage showToast={showToast} />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
