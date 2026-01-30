import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from './app/contexts/AuthContext';
import { BrowserRouter } from 'react-router';
import App from './app/App';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
        <App />
  </React.StrictMode>
);  