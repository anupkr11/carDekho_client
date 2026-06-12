import React, { useState, useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';

function App() {
  const token = useAuthStore((state) => state.token);
  const [currentPage, setCurrentPage] = useState('login');

  // Route Guarding: sync routing state with token availability
  useEffect(() => {
    if (!token) {
      setCurrentPage('login');
    } else {
      setCurrentPage('home');
    }
  }, [token]);

  const navigate = (page) => {
    if (page === 'home' && !token) {
      setCurrentPage('login');
      return;
    }
    setCurrentPage(page);
  };

  return (
    <>
      {currentPage === 'login' && <Login navigate={navigate} />}
      {currentPage === 'signup' && <Signup navigate={navigate} />}
      {currentPage === 'home' && <Home navigate={navigate} />}
    </>
  );
}

export default App;
