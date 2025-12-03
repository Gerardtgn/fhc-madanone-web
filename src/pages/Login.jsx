import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { Mail, Lock, ShoppingCart, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import userService from '../services/userService';
import ErrorMessage from '../components/common/ErrorMessage';
import SuccessMessage from '../components/common/SuccessMessage';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [errorTitle, setErrorTitle] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(null);
  const [successTitle, setSuccessTitle] = useState(null);
  const navigate = useNavigate(); 


  const { login, logout } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try{
      const response = await userService.login({ username, password });
      const data = response.data;
      if(data.user.status){
      login(response.data);
      navigate('/dashboard'); 
      }else{
        setErrorTitle('Compte désactivé');
        setAlert('Votre compte est désactivé. Veuillez contacter l\'administrateur.');
        logout();
      }
      
    } catch (error) {
      setErrorTitle('Erreur');
      setAlert('Échec de la connexion. Vérifiez vos identifiants.');
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-inter">
      <SuccessMessage title={successTitle} message={alertSuccess} onClose={() => setAlertSuccess(null)} />
      <ErrorMessage title={errorTitle} message={alert} onClose={()=> setAlert(null)} />
      {/* Conteneur principal */}
      <div className="w-full max-w-md">
        
        {/* Card de connexion */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 animate-fade-in border border-gray-100">

          {/* Logo et icône */}
          <div className="flex justify-center">
            <div className="rounded-2xl ">
              <img src={logo} alt="LAMADONE" className='w-[150px]' />
              
            </div>
          </div>

          {/* Titre */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              Bienvenue!
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Connectez-vous à votre espace de gestion
            </p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Champ Username */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                Username
              </label>
              <div className="relative">
                <Mail 
                  className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" 
                  size={20} 
                />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-gray-300 rounded-lg 
                             text-gray-800 placeholder:text-gray-400
                             focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                             outline-none transition-all text-sm sm:text-base
                             hover:border-gray-400"
                  placeholder="admin"
                  required
                />
              </div>
            </div>

            {/* Champ Mot de passe */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                Mot de passe
              </label>
              <div className="relative">
                <Lock 
                  className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" 
                  size={20} 
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 bg-white border border-gray-300 rounded-lg 
                             text-gray-800 placeholder:text-gray-400
                             focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                             outline-none transition-all text-sm sm:text-base
                             hover:border-gray-400"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 
                             text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Lien mot de passe oublié */}

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white 
                         py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 
                         transition-all duration-200 shadow-lg hover:shadow-xl 
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transform hover:scale-[1.02] active:scale-[0.98]
                         flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Connexion...</span>
                </>
              ) : (
                <span>Se connecter</span>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 px-4">
          <p className="text-xs sm:text-sm text-gray-600">
           Madone Abomey-Calavi
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Tous droits réservés
          </p>
        </div>
      </div>

      {/* Animation CSS (inchangée) */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        /* Utiliser la police Inter */
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      
      {/* Import de la police Inter */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    </div>
  );
};

export default Login;