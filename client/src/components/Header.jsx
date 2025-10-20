import { memo } from 'react'; //Optimizes the component by preventing unnecessary re-renders if props/state don’t change.
import Button from './Button';
import { LogOut, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Header = memo(() => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 
          onClick={() => navigate('/')}
          className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent cursor-pointer"
        >
          Blog Gallery
        </h1>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-gray-700 font-medium">Welcome, {user?.name}!</span>
              <Button onClick={logout} variant="danger" className="flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button onClick={() => navigate('/login')} variant="secondary" className="flex items-center gap-2">
                <LogIn className="w-4 h-4" /> Login
              </Button>
              <Button onClick={() => navigate('/signup')} variant="success" className="flex items-center gap-2">
                <UserPlus className="w-4 h-4" /> Signup
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
});

export default Header;
