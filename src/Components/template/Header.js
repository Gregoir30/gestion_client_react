import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faUser, 
  faBoxOpen, 
  faHome, 
  faUsers,
  faStore,
  faBars,
  faTimes
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo Section */}
          <div className="navbar-logo">
            <a href="/" className="logo-link">
              <FontAwesomeIcon icon={faStore} className="logo-icon" />
              <span className="logo-text">Gestion Client</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle" 
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
          </button>

          {/* Navigation Menu */}
          <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li className="navbar-item">
              <a href="/" className="navbar-link">
                <FontAwesomeIcon icon={faHome} className="nav-icon" />
                <span>Accueil</span>
              </a>
            </li>
            
            <li className="navbar-item">
              <a href="/clients" className="navbar-link">
                <FontAwesomeIcon icon={faUsers} className="nav-icon" />
                <span>Clients</span>
              </a>
            </li>
            
            <li className="navbar-item">
              <a href="/users" className="navbar-link">
                <FontAwesomeIcon icon={faUser} className="nav-icon" />
                <span>Employes</span>
              </a>
            </li>
            
            <li className="navbar-item">
              <a href="/produits" className="navbar-link">
                <FontAwesomeIcon icon={faBoxOpen} className="nav-icon" />
                <span>Produits</span>
              </a>
            </li>
          </ul>

          {/* User Profile (Optional) */}
          <div className="navbar-profile">
            <a href="/profile" className="profile-link">
              <FontAwesomeIcon icon={faUser} className="profile-icon" />
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={toggleMobileMenu}></div>
      )}

      <style jsx>{`
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .navbar {
          padding: 1rem 0;
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 1.5rem;
        }

        .navbar-logo .logo-link {
          display: flex;
          align-items: center;
          text-decoration: none;
          color: white;
          font-size: 1.5rem;
          font-weight: bold;
          transition: transform 0.3s ease;
        }

        .navbar-logo .logo-link:hover {
          transform: scale(1.05);
        }

        .logo-icon {
          margin-right: 0.5rem;
          font-size: 1.8rem;
        }

        .logo-text {
          font-family: 'Arial', sans-serif;
          letter-spacing: 0.5px;
        }

        .navbar-menu {
          display: flex;
          list-style: none;
          gap: 2rem;
          margin: 0;
          padding: 0;
          align-items: center;
        }

        .navbar-item {
          position: relative;
        }

        .navbar-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .navbar-link:hover {
          background-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
        }

        .nav-icon {
          font-size: 1.1rem;
        }

        .navbar-profile .profile-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .navbar-profile .profile-link:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .profile-icon {
          font-size: 1.2rem;
        }

        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 0.5rem;
        }

        .mobile-menu-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .navbar-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 80%;
            height: calc(100vh - 70px);
            flex-direction: column;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 2rem;
            gap: 1.5rem;
            transition: left 0.3s ease;
            z-index: 1000;
          }

          .navbar-menu.active {
            left: 0;
          }

          .navbar-item {
            width: 100%;
          }

          .navbar-link {
            justify-content: flex-start;
            padding: 1rem;
            font-size: 1.1rem;
          }

          .mobile-menu-toggle {
            display: block;
          }

          .navbar-menu.active ~ .mobile-menu-overlay {
            display: block;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            padding: 0 1rem;
          }

          .logo-text {
            font-size: 1.2rem;
          }

          .logo-icon {
            font-size: 1.5rem;
          }
        }

        /* Animation for active link */
        .navbar-link.active {
          background-color: rgba(255, 255, 255, 0.25);
          font-weight: bold;
        }

        /* Ripple effect on click */
        .navbar-link:active {
          transform: scale(0.95);
        }
      `}</style>
    </header>
  );
};

export default Header;