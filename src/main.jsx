import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

import { AuthProvider } from './context/AuthContext.jsx';
import ApiInitializer from './components/ApiInitializer';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ApiInitializer /> 
      <App />
    </AuthProvider>
  </StrictMode>,
)