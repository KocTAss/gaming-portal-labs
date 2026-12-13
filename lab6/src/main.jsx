import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Точка входа приложения.
// StrictMode включает строгий режим React: он подсвечивает потенциальные
// проблемы (небезопасные методы жизненного цикла, побочные эффекты в render).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
