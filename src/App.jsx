import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import MainLayout from './components/MainLayout';
import DashboardHome from './pages/DashboardHome';
import ProtectedRoute from './components/ProtectedRoute';

// Importé pour vérifier l'état d'authentification
import { useAuth } from './context/AuthContext'; 

// Composant pour gérer la redirection de la racine (/)
const HomeRedirect = () => {
  const { auth } = useAuth();
  
  // Si l'utilisateur est authentifié (auth existe), rediriger vers le dashboard
  if (auth) {
    return <Navigate to="/dashboard" replace />;
  }

  // Sinon, rediriger vers la page de connexion explicite
  return <Navigate to="/login" replace />; 
};


function App() {
  return (
    <Router>
      <Routes>
        {/* Route racine (/) utilise HomeRedirect pour l'aiguillage */}
        <Route path="/" element={<HomeRedirect />} />
        
        {/* Page de connexion explicite, utilisée pour la redirection */}
        <Route path="/login" element={<Login />} />


        {/* Routes protégées */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Route protégée pour le tableau de bord */}
          <Route path="/dashboard" element={<DashboardHome />} />
        </Route>

        {/* Route fallback : capture toutes les autres URL et redirige vers la racine (/) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;