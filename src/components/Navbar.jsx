import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      setUser(userEmail);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    setUser(null);
    navigate('/');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-slideDown ${isScrolled ? 'glass-white shadow-lg' : 'glass'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className={`text-2xl font-bold transition-colors duration-300 ${isScrolled ? 'gradient-text' : 'text-white'
              }`}
          >
            💰 Expense Tracker
          </Link>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${isScrolled
                      ? 'text-gray-700 hover:bg-gray-100'
                      : 'text-white hover:bg-white/20'
                    }`}
                >
                  Dashboard
                </Link>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${isScrolled ? 'bg-gray-100' : 'bg-white/10'
                  }`}>
                  <FiUser className={isScrolled ? 'text-gray-600' : 'text-white'} />
                  <span className={`text-sm font-medium ${isScrolled ? 'text-gray-700' : 'text-white'
                    }`}>
                    {user.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="group bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center gap-2"
                >
                  <FiLogOut className="group-hover:rotate-12 transition-transform" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${isScrolled
                      ? 'text-gray-700 hover:bg-gray-100'
                      : 'text-white hover:bg-white/20'
                    }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;