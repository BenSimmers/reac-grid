import ReactDOM from 'react-dom/client';
import AppWithProvider from './App.tsx'; // Import the App wrapped with the provider
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <AppWithProvider />
);
