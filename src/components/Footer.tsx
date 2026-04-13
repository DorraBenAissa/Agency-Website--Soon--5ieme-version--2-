import { motion } from 'motion/react';
import { Mail, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import logoSoonWhite from 'figma:asset/2adfb86161edb2814adcc687a3c57eb7f50504bb.png';
import { useState, useEffect } from 'react';
import { LoginModal } from './auth/LoginModal';
import { SERVER_URL } from '../utils/supabase/client';

const TiktokIcon = ({ size = 24, className = '', ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [content, setContent] = useState<any>({
    footerAbout: "Agence de communication à 360° dédiée à transformer vos ambitions en expériences de marque remarquables.",
    footerContactTitle: "L'agence"
  });

  useEffect(() => {
    fetch(`${SERVER_URL}/content`).then(r => r.json()).then(d => {
      if (d.footer) setContent(prev => ({ ...prev, ...d.footer }));
    }).catch(console.error);
  }, []);

  const handleLogin = () => {
    // Rediriger vers le dashboard après connexion
    console.log('Connexion réussie, redirection...');
    navigate('/admin-dashboard');
    // Force scroll top
    window.scrollTo(0, 0);
  };

  const footerLinks = {
    agence: [
      { label: 'À propos', href: '/agence' },
      { label: 'Notre équipe', href: '/agence' },
      { label: 'Nos valeurs', href: '/agence' },
      { label: 'Carrières', href: '/rejoindre' },
    ],
    services: [
      { label: 'Design de marque', href: '/domaine/branding' },
      { label: 'Stratégie de communication', href: '/domaine/strategie' },
      { label: 'Webdesign', href: '/domaine/web' },
      { label: 'Vidéo & 3D', href: '/domaine/3d-motion' },
      { label: 'Acquisition de leads', href: '/domaine/acquisition' },
      { label: 'Réseaux sociaux', href: '/domaine/social' },
    ],
    ressources: [
      { label: 'Portfolio', href: '/cas-clients' },
      { label: 'Magazine', href: '/blog' },
      { label: 'Glossaire', href: '/lexique' },
      { label: 'Contact', href: '/contact' },
    ],
    legal: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'Politique de confidentialité', href: '/politique-confidentialite' },
      { label: 'CGV', href: '/cgv' },
      { label: 'Cookies', href: '/cookies' },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/soon-agency-making-your-brand-fly/?originalSubdomain=fr', label: 'LinkedIn' },
    { icon: TiktokIcon, href: 'https://www.tiktok.com/@soon_agency', label: 'TikTok', size: 22 },
    { icon: Instagram, href: 'https://www.instagram.com/soon_feed', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/Graphissime/?locale=fr_FR', label: 'Facebook' },
  ];

  return (
    <footer className="bg-[#e26f57] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <Link to="/" className="block">
                <img src={logoSoonWhite} alt="Soon - Making your brand fly" className="h-20 w-auto" />
              </Link>
            </motion.div>
            <p className="text-white/90 mb-8 leading-relaxed">
              {content.footerAbout}
            </p>
            <div className="space-y-4">
              <a href="mailto:hello@soon-agency.com" className="flex items-center gap-4 text-white/80 hover:text-white transition-colors group">
                <div className="w-10 h-10 bg-white/10 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail size={18} strokeWidth={1.5} />
                </div>
                <span>hello@soon-agency.com</span>
              </a>
              <div className="flex items-start gap-4 text-white/80 group">
                <div className="w-10 h-10 bg-white/10 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm flex items-center justify-center group-hover:bg-white/20 transition-colors flex-shrink-0">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <span className="pt-2">Immeuble Jazz, 26 avenue Hergé<br />77700 Chessy - Val d'Europe</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-lg mb-6">{content.footerContactTitle}</h3>
            <ul className="space-y-3">
              {footerLinks.agence.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  type="button"
                  className="bg-transparent border-none p-0 cursor-pointer text-white/80 hover:text-white transition-colors text-left font-normal underline underline-offset-4"
                >
                  Espace équipe
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-6">Ressources</h3>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-6">Légal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <p className="text-white/80 text-sm">
                © {currentYear} Soon Agency. Tous droits réservés.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className="w-10 h-10 bg-white/10 text-white rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm flex items-center justify-center hover:bg-white/20 transition-colors shadow-sm"
                    aria-label={social.label}
                  >
                    <Icon size={social.size || 18} strokeWidth={1.5} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
      />
    </footer>
  );
}