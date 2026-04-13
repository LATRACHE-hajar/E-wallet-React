import logoImg from './assets/e-Wallet6.gif';

export default function Dashboard() {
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
              <h2>Bonjour, <span> ? </span> !</h2>
              <p className="date-display"></p>
            </div>

            <div className="summary-cards">
              <div className="summary-card">
                <div className="card-icon blue">
                  <i className="fas fa-wallet"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Solde disponible</span>
                  <span className="card-value">? </span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon green">
                  <i className="fas fa-arrow-up"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Revenus </span>
                  <span className="card-value">?</span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon red">
                  <i className="fas fa-arrow-down"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Dépenses </span>
                  <span className="card-value">?</span>
                </div>
              </div>

              <div className="summary-card">
                <div className="card-icon purple">
                  <i className="fas fa-credit-card"></i>
                </div>
                <div className="card-details">
                  <span className="card-label">Cartes actives</span>
                  <span className="card-value">?</span>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h3>Actions rapides</h3>
              <div className="action-buttons">
                <button className="action-btn">
                  <i className="fas fa-paper-plane"></i>
                  <span>Transférer</span>
                </button>
                <button className="action-btn">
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
                <div className="transaction-item">
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer>
        <p>&copy; 2026 E-Wallet. Tous droits réservés.</p>
      </footer>
    </div>
  );
}