import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { CareerProvider } from './context/CareerContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <CareerProvider>
        <App />
      </CareerProvider>
    </ThemeProvider>
  </React.StrictMode>
);
