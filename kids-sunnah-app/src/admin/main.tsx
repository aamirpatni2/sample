import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/800.css';
import './admin.css';
import { AdminApp } from './Admin';

createRoot(document.getElementById('root')!).render(<React.StrictMode><AdminApp /></React.StrictMode>);
