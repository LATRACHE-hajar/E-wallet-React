import React, { useState } from 'react';
import Transfert from './Transfert.jsx';
import Recharge from './Recharge.jsx';
import logoImg from './assets/e-Wallet6.gif';

export default function Dashboard({ user, setUser, onLogout }) {
  const [showTransfer, setShowTransfer] = useState(false);
  const [showRecharge, setShowRecharge] = useState(false);

  const revenus = user.wallet.transactions
    .filter(t => t.type === "credit")
    .reduce((total, t) => total + t.amount, 0);

  const depenses = user.wallet.transactions
    .filter(t => t.type === "debit")
    .reduce((total, t) => total + t.amount, 0);

  const handleTransfert = (beneficiaireId, montant) => {
    if (user.wallet.balance < montant) {
      alert("Solde insuffisant !");
      return;
    }
    const updatedUser = { ...user };
    updatedUser.wallet.balance -= montant;
    updatedUser.wallet.transactions.unshift({
      id: Date.now().toString(),
      type: "debit",
      amount: montant,
      date: new Date().toLocaleDateString("fr-FR"),
      to: "Bénéficiaire"
    });
    setUser(updatedUser);
    setShowTransfer(false); 
    alert("Transfert réussi !");
  };

  const handleRecharge = (carteNum, montant) => {
    const updatedUser = { ...user };
    const card = updatedUser.wallet.cards.find(c => c.numcards === carteNum);
    if (card.balance < montant) {
      alert("Solde de la carte insuffisant !");
      return;
    }
    card.balance -= montant;
    updatedUser.wallet.balance += montant;
    updatedUser.wallet.transactions.unshift({
      id: Date.now().toString(),
      type: "credit",
      amount: montant,
      date: new Date().toLocaleDateString("fr-FR"),
      from: `Carte ****${carteNum.slice(-4)}`
    });
    setUser(updatedUser);
    setShowRecharge(false);
    alert("Recharge réussie !");
  };

  return (
    <div className="dashboard-main">
      <header>
        <nav className="navbar">
          <a href="/" className="logo">
            <img src={logoImg} alt="Logo E-Wallet" />
          </a>
          <ul className="nav-links">
          </ul>
        </nav>
      </header>

      <div className="dashboard-container">
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <ul>
              <li className="active">
                <a href="#overview">
                  <i className="fas fa-home"></i>
                  <span>Vue d'ensemble</span>
                </a>
              </li>
              <li>
                <a href="#transactions">
                  <i className="fas fa-exchange-alt"></i>
                  <span>Transactions</span>
                </a>
              </li>
              <li>
                <a href="#cards">
                  <i className="fas fa-credit-card"></i>
                  <span>Mes cartes</span>
                </a>
              </li>
              <li>
                <a href="#transfers">
                  <i className="fas fa-paper-plane"></i>
                  <span>Transferts</span>
                </a>
              </li>
              <li className="separator"></li>
              <li>
                <a href="#support">
                  <i className="fas fa-headset"></i>
                  <span>Aide & Support</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <div className="dashboard-content">
          
          <section id="overview" className="dashboard-section active">
            <div className="section-header">
              <h2>Bonjour, <span> {user.name} </span> !</h2>
              <p className="date-display">{new Date().toLocaleDateString("fr-FR")}</p>
            </div>

            <div className="summary-cards">
              <div className="summary-card">
                <div className="card-icon blue">
                  <i className="fas fa-wallet"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Solde disponible</span>
                  <span className="card-value">{user.wallet.balance} MAD </span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon green">
                  <i className="fas fa-arrow-up"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Revenus </span>
                  <span className="card-value">{revenus} MAD</span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon red">
                  <i className="fas fa-arrow-down"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Dépenses </span>
                  <span className="card-value">{depenses} MAD</span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon purple">
                  <i className="fas fa-credit-card"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Cartes actives</span>
                  <span className="card-value">{user.wallet.cards.length}</span>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h3>Actions rapides</h3>
              <div className="action-buttons">
                <button className="action-btn" onClick={() => setShowTransfer(true)}>
                  <i className="fas fa-paper-plane"></i>
                  <span>Transférer</span>
                </button>
                <button className="action-btn" onClick={() => setShowRecharge(true)}>
                  <i className="fas fa-plus-circle"></i>
                  <span>Recharger</span>
                </button>
                <button className="action-btn">
                  <i className="fas fa-hand-holding-usd"></i>
                  <span>Demander</span>
                </button>
              </div>
            </div>

            <div className="recent-transactions">
              <div className="section-header">
                <h3>Transactions récentes</h3>
              </div>
              <div className="transactions-list">
                {user.wallet.transactions.map((tx, index) => (
                <div className="transaction-item" key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee' }}>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                      <div className={`transaction-icon ${tx.type}`}>
                        <i className={`fas fa-arrow-${tx.type === 'credit' ? 'up' : 'down'}`}></i>
                      </div>
                      <div>
                        <span style={{ display: 'block', fontWeight: 'bold' }}>{tx.type === 'credit' ? `De: ${tx.from}` : `Vers: ${tx.to}`}</span>
                        <span style={{ fontSize: '0.8rem', color: 'gray' }}>{tx.date}</span>
                      </div>
                    </div>
                    <span style={{ fontWeight: 'bold', color: tx.type === 'credit' ? 'green' : 'red' }}>
                      {tx.type === 'credit' ? '+' : '-'}{tx.amount} MAD
                    </span>
                </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer>
        <p>&copy; 2026 E-Wallet. Tous droits réservés.</p>
      </footer>

      {showTransfer && (
        <Transfert
          user={user} 
          onClose={() => setShowTransfer(false)} 
          onTransfert={handleTransfert} 
        />
      )}

      {showRecharge && (
        <Recharge
          user={user} 
          onClose={() => setShowRecharge(false)} 
          onRecharge={handleRecharge} 
        />
      )}

    </div>
  );
}