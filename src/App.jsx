import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import EditProfile from './pages/EditProfile';
import './index.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const updateUserState = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
      try {
        setCurrentUser(JSON.parse(user));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    updateUserState();
    setIsLoading(false);

    const handleStorageChange = () => {
      updateUserState();
    };

    window.addEventListener('userLogin', handleStorageChange);
    return () => {
      window.removeEventListener('userLogin', handleStorageChange);
    };
  }, []);

  const ProtectedRoute = ({ children }) => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-screen">
          <div className="loader"></div>
        </div>
      );
    }
    
    if (!currentUser) {
      return <Navigate to="/" />;
    }
    
    return children;
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Always show Navbar */}
        <Navbar currentUser={currentUser} />
        <div className="pt-16">
          <Routes>
            <Route path="/" element={
              currentUser ? <Navigate to="/home" /> : <LandingPage setCurrentUser={setCurrentUser} />
            } />
            <Route path="/home" element={
              <ProtectedRoute>
                <Home currentUser={currentUser} />
              </ProtectedRoute>
            } />
            <Route path="/profile/:id" element={
              <ProtectedRoute>
                <Profile currentUser={currentUser} />
              </ProtectedRoute>
            } />
            <Route path="/create" element={
              <ProtectedRoute>
                <CreatePost currentUser={currentUser} />
              </ProtectedRoute>
            } />
            <Route path="/edit-post/:id" element={
              <ProtectedRoute>
                <EditPost currentUser={currentUser} />
              </ProtectedRoute>
            } />
            <Route path="/edit-profile/:id" element={
              <ProtectedRoute>
                <EditProfile currentUser={currentUser} setCurrentUser={setCurrentUser} />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;