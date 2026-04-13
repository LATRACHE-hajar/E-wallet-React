// src/App.jsx
import Header from './Header.jsx';
import MainCenter from './MainCenter.jsx';
import Footer from './Footer.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import './App.css'; 

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <MainCenter />
      <Footer />
      <Login/>
      <Dashboard/>
    </div>
  );
}