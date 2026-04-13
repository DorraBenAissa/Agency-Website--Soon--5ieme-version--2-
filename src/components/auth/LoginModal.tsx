import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, EyeOff, Lock, ArrowRight, UserPlus, Check, ChevronLeft } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [view, setView] = useState<'login' | 'signup'>('login');
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Signup State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [acceptedCharter, setAcceptedCharter] = useState(false);
  
  // Simulation State
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const resetForm = () => {
    setSuccessMsg('');
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setSignupEmail('');
    setSignupPassword('');
    setConfirmPassword('');
    setAcceptedCharter(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation du délai réseau
    setTimeout(() => {
        setIsLoading(false);
        onLogin();
        onClose();
        // Force redirection vers le dashboard interne
        window.location.href = '/admin-dashboard';
        window.scrollTo(0, 0);
    }, 800);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation création compte
    setTimeout(() => {
        setIsLoading(false);
        setSuccessMsg('Compte créé avec succès.');
        setView('login');
        setEmail(signupEmail); // Pré-remplir l'email
        
        // Clear success message after a few seconds
        setTimeout(() => {
             setSuccessMsg('');
        }, 5000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-tl-[3rem] rounded-br-[3rem] shadow-2xl overflow-hidden p-8 z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            {view === 'login' ? (
                // --- LOGIN VIEW ---
                <>
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-12 h-12 bg-[#e26f57]/10 rounded-full flex items-center justify-center mb-4 text-[#e26f57]">
                            <Lock size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Espace équipe</h2>
                        <p className="text-sm text-gray-500 mt-2 text-center">
                            Accès réservé aux membres de l'équipe SOON.
                        </p>
                    </div>

                    {successMsg && (
                        <div className="mb-6 p-3 bg-green-50 text-green-700 text-sm rounded-lg flex items-center justify-center gap-2">
                            <Check size={16} />
                            {successMsg}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="prenom.nom@soon.fr"
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">Mot de passe</label>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none transition-all pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="h-4 w-4 rounded border-gray-300 text-[#e26f57] focus:ring-[#e26f57]"
                                />
                                <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                                    Se souvenir de moi
                                </label>
                            </div>
                            <a href="#" className="text-xs text-[#e26f57] hover:underline">
                                Mot de passe oublié ?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 bg-[#e26f57] text-white font-medium rounded-lg hover:bg-[#d45a42] focus:ring-4 focus:ring-[#e26f57]/20 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#e26f57]/20 disabled:opacity-70"
                        >
                            {isLoading ? 'Connexion...' : <>Se connecter <ArrowRight size={18} /></>}
                        </button>
                    </form>

                    <div className="mt-6 text-center space-y-4">
                         <button
                            type="button"
                            onClick={() => { resetForm(); setView('signup'); }}
                            className="text-sm font-medium text-gray-900 hover:text-[#e26f57] transition-colors"
                        >
                            Créer un compte
                        </button>
                        
                        <p className="text-xs text-gray-400">
                            Connexion simulée – prototype Figma
                        </p>
                    </div>
                </>
            ) : (
                // --- SIGNUP VIEW ---
                <>
                    <div className="flex flex-col items-center mb-6">
                         <div className="w-12 h-12 bg-[#e26f57]/10 rounded-full flex items-center justify-center mb-4 text-[#e26f57]">
                            <UserPlus size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Créer un compte équipe</h2>
                        <p className="text-sm text-gray-500 mt-2 text-center px-4">
                            La création de compte est réservée aux membres de l'équipe SOON.
                        </p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Prénom</label>
                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none"
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Nom</label>
                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Email professionnel</label>
                            <input
                                type="email"
                                value={signupEmail}
                                onChange={(e) => setSignupEmail(e.target.value)}
                                placeholder="prenom.nom@soon.fr"
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none"
                                required
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Mot de passe</label>
                            <div className="relative">
                                <input
                                    type={showSignupPassword ? 'text' : 'password'}
                                    value={signupPassword}
                                    onChange={(e) => setSignupPassword(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none pr-10"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showSignupPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                         <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none"
                                required
                            />
                        </div>

                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input
                                    id="charter"
                                    type="checkbox"
                                    checked={acceptedCharter}
                                    onChange={(e) => setAcceptedCharter(e.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-[#e26f57] focus:ring-[#e26f57]"
                                    required
                                />
                            </div>
                            <div className="ml-2 text-sm">
                                <label htmlFor="charter" className="font-medium text-gray-700">
                                    J'ai pris connaissance de la charte interne
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 bg-[#e26f57] text-white font-medium rounded-lg hover:bg-[#d45a42] focus:ring-4 focus:ring-[#e26f57]/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-70"
                        >
                            {isLoading ? 'Création...' : 'Créer mon compte'}
                        </button>
                    </form>

                     <div className="mt-4 text-center">
                        <button
                            type="button"
                            onClick={() => { resetForm(); setView('login'); }}
                            className="text-sm font-medium text-gray-900 hover:text-[#e26f57] transition-colors flex items-center justify-center gap-2 mx-auto"
                        >
                            <ChevronLeft size={16} /> Déjà un compte ? Se connecter
                        </button>
                    </div>
                </>
            )}
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}