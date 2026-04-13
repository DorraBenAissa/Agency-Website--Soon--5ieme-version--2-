import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import logoSoonWhite from 'figma:asset/2adfb86161edb2814adcc687a3c57eb7f50504bb.png';
import { LoginModal } from './auth/LoginModal';
import { SERVER_URL } from '../utils/supabase/client';

const MotionLink = motion.create(Link);

export function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [navLinks] = useState([
    { label: 'Accueil', href: '/' },
    { label: 'L\'agence', href: '/agence' },
    { label: 'Offres', href: '/offres' },
    { label: 'Portfolio', href: '/cas-clients' },
    { label: 'Magazine', href: '/blog' },
    { label: 'Glossaire', href: '/lexique' },
    { label: 'Nous rejoindre', href: '/rejoindre' },
  ]);

  useEffect(() => {
    fetch(`${SERVER_URL}/navigation`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          // Map hash based paths to new routes if needed
          const mappedData = d.map(item => ({
            ...item,
            href: item.href.startsWith('#') ? (item.href === '#home' ? '/' : `/${item.href.substring(1)}`) : item.href
          }));
          setMenuItems(mappedData);
        }
      })
      .catch(console.error);
  }, []);

  const handleLogin = () => {
    navigate('/admin-dashboard');
  };

  return (
    <>
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#e26f57]/95 backdrop-blur-sm border-b border-[#d45a42]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Link to="/" className="block">
              <img src={logoSoonWhite} alt="Soon - Making your brand fly" className="h-20 w-auto" />
            </Link>
          </motion.div>

          {/* Desktop Navigation & CTA Wrapper */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {navLinks.map((item, index) => {
                return (
                  <MotionLink
                    key={index}
                    to={item.href}
                    whileHover={{ y: -2 }}
                    className="text-sm text-white hover:text-gray-900 transition-colors"
                  >
                    {item.label}
                  </MotionLink>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-2.5 bg-gray-900 text-white rounded-full hover:bg-black transition-colors"
                >
                  <span className="hidden xl:inline">Prendre rendez-vous</span>
                  <span className="xl:hidden">Rendez-vous</span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden pt-4 pb-6 flex flex-col gap-4"
          >
            {navLinks.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-gray-900 transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center justify-center px-6 py-2.5 bg-gray-900 text-white rounded-full hover:bg-black transition-colors mt-2"
            >
              Prendre rendez-vous
            </Link>
          </motion.nav>
        )}
      </div>
    </motion.header>

    <LoginModal 
      isOpen={isLoginModalOpen}
      onClose={() => setIsLoginModalOpen(false)}
      onLogin={handleLogin}
    />
    </>
  );
}