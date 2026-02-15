import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'login', 'register', 'landing', 'dashboard'

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onSwitchToRegister={() => setCurrentPage('register')} />;
      case 'register':
        return <Register onSwitchToLogin={() => setCurrentPage('login')} />;
      case 'landing':
        return <Landing />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Landing />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
      
      {/* Navigation Helper (for demo purposes) */}
      <div className="page-navigator">
        <button onClick={() => setCurrentPage('login')}>Login</button>
        <button onClick={() => setCurrentPage('register')}>Register</button>
        <button onClick={() => setCurrentPage('landing')}>Landing</button>
        <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
      </div>
    </div>
  );
}

export default App;
