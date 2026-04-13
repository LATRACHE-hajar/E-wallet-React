import logoImg from './assets/e-wallet-logo.avif';
import loginGif from './assets/e-Wallet6.gif';

export default function Login() {
  return (
    <div className="login-page">
      <header>
        <nav className="navbar">
          <a href="/" className="logo">
            <img src={logoImg} alt="Logo E-Wallet" />
          </a>
          <ul className="nav-links">
            <li><a href="/">Accueil</a></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Fonctionnalités</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Connexion</h1>
            <p>
              Accédez à votre E-Wallet en toute sécurité et gérez vos transactions en toute confiance.
            </p>
            
            <form className="login-form">
              <div className="input-group">
                <input 
                  type="email" 
                  placeholder="Adresse e-mail" 
                  required 
                />
              </div>
              <div className="input-group">
                <input 
                  type="password" 
                  placeholder="Mot de passe" 
                  required 
                />
                <span className="toggle-password">👁</span>
              </div>
              <button type="button" className="btn btn-primary">
                Se connecter
              </button>
            </form>

            <p style={{ marginTop: '15px', fontSize: '0.9rem' }}>
              Vous n’avez pas encore de compte ? 
              <a href="#" style={{ color: '#3b66f6', fontWeight: 600, marginLeft: '5px' }}>
                S’inscrire
              </a>
            </p>
          </div>

          <div className="hero-image">
            <img src={loginGif} alt="Illustration de connexion" />
          </div>
        </section>
      </main>
    </div>
  );
}