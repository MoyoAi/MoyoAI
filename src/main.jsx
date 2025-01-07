import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';  // This imports your App component which includes ThemeProvider and Chat
import './styles/browser-specific/chrome.css'; // Chrome specific styles
import './styles/browser-specific/safari.css'; // Safari specific styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> {/* This wraps the app in ThemeProvider and renders Chat */}
  </React.StrictMode>
);
