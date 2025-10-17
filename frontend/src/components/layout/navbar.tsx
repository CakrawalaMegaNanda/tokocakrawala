import React, { useState } from 'react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { key: 'barang', label: '📦 Barang', icon: '📦' },
    { key: 'pembeli', label: '👥 Pembeli', icon: '👥' },
    { key: 'transaksi', label: '💳 Transaksi', icon: '💳' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        {/* Logo */}
        <div style={styles.logo}>
          <h2 style={styles.logoText}>🏪 TokoCakrawala</h2>
        </div>

        {/* Desktop Menu */}
        <div style={styles.desktopMenu}>
          {navItems.map((item) => (
            <button
              key={item.key}
              style={{
                ...styles.navButton,
                ...(activeTab === item.key ? styles.activeNavButton : {})
              }}
              onClick={() => onTabChange(item.key)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              <span style={styles.navLabel}>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          style={styles.mobileMenuButton}
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.key}
              style={{
                ...styles.mobileNavButton,
                ...(activeTab === item.key ? styles.activeNavButton : {})
              }}
              onClick={() => {
                onTabChange(item.key);
                setIsMobileMenuOpen(false);
              }}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              <span style={styles.navLabel}>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#2c3e50',
    position: 'sticky' as const,
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  logo: {
    flexShrink: 0,
  },
  logoText: {
    color: 'white',
    margin: 0,
    fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
    whiteSpace: 'nowrap' as const,
  },
  desktopMenu: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'transparent',
    border: '1px solid #34495e',
    color: 'white',
    padding: '0.6rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '0.9rem',
    whiteSpace: 'nowrap' as const,
  },
  activeNavButton: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  navIcon: {
    fontSize: '1rem',
  },
  navLabel: {
    fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
  },
  mobileMenuButton: {
    display: 'none',
    backgroundColor: 'transparent',
    border: '1px solid #34495e',
    color: 'white',
    padding: '0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    width: '40px',
    height: '40px',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenu: {
    display: 'none',
    flexDirection: 'column' as const,
    gap: '0.5rem',
    padding: '0.5rem 1rem 1rem 1rem',
    backgroundColor: '#34495e',
    borderTop: '1px solid #46627f',
  },
  mobileNavButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: 'transparent',
    border: '1px solid #46627f',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '0.95rem',
    width: '100%',
    textAlign: 'left' as const,
  },
};

// Responsive styles
const addNavbarResponsiveStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      .desktop-menu {
        display: none !important;
      }
      
      .mobile-menu-button {
        display: flex !important;
      }
      
      .mobile-menu {
        display: flex !important;
      }
    }
    
    @media (min-width: 769px) {
      .mobile-menu {
        display: none !important;
      }
    }
    
    /* Hover effects */
    @media (hover: hover) {
      .nav-button:hover {
        background-color: #34495e !important;
        transform: translateY(-1px);
      }
      
      .mobile-nav-button:hover {
        background-color: #3c5a78 !important;
      }
      
      .mobile-menu-button:hover {
        background-color: #34495e !important;
      }
    }
  `;
  document.head.appendChild(style);
};

addNavbarResponsiveStyles();

export default Navbar;