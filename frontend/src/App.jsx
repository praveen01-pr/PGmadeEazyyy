import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { API_BASE_URL } from './services/api';

function App() {
  useEffect(() => {
    // Pre-warm the backend on Render as soon as the site opens
    fetch(`${API_BASE_URL}/api/health`).catch(() => {});
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-black">
        <Toaster position="top-right" />
        <Header />
        <AppRoutes />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;