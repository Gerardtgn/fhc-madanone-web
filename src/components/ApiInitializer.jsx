import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { setLogoutCallback } from '../services/api';

function ApiInitializer() {
  const { logout } = useAuth();

  useEffect(() => {
    // Injecter la vraie fonction logout du contexte dans le module api.js
    setLogoutCallback(logout);
  }, [logout]); // Dépendance à logout pour s'assurer que si logout change (rare), le callback est mis à jour

  return null; // Ce composant ne rend rien, il ne sert qu'à initialiser
}

export default ApiInitializer;