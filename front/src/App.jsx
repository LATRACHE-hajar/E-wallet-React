import React, { useState } from 'react';
import Header from './Header.jsx';
import MainCenter from './MainCenter.jsx';
import Footer from './Footer.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import './App.css'; 

export default function App() {
  //on definit l etat pour savoir quelle page afficher home, login, ou dashboard
  const [currentPage,setCurrentPage] = useState('home');
  //etat pour stocker toutes les donnees de user connecte
  const [user, setUser] = useState(null);
  return (
    <div className="app-container">
      {currentPage === 'home' && (
        <>
          <Header onNavigate={setCurrentPage} />
          {/* On passe setCurrentPage en Prop à MainCenter pour le bouton Login */}
          <MainCenter onNavigate={setCurrentPage} />
          <Footer />
        </>
      )}

      {currentPage === 'login' && (
        <Login 
          onNavigate={setCurrentPage} 
          onLoginSuccess={(userData) => {
            setUser(userData); // On sauvegarde les données de l'utilisateur (Ali ou Ahmed)
            setCurrentPage('dashboard'); // On change la page
          }} 
        />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard 
          user={user} 
          setUser={setUser} // Pour pouvoir modifier le solde lors d'un transfert
          onLogout={() => {
            setUser(null); // On vide les données
            setCurrentPage('home'); // On retourne à l'accueil
          }} 
        />
      )}
    </div>
  );
}