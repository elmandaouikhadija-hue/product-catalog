
function Header() {
  return (
    <header style={{
      backgroundColor: '#1e3a8a',
      color: 'white',
      padding: '18px 40px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>

        <h1 style={{ fontSize: '24px' }}>
          Product Catalog
        </h1>

        <nav style={{ display: 'flex', gap: '25px' }}>
          <a href="#home" style={{ color: 'white', textDecoration: 'none' }}>
            Accueil
          </a>

          <a href="#products" style={{ color: 'white', textDecoration: 'none' }}>
            Produits
          </a>

          <a href="#about" style={{ color: 'white', textDecoration: 'none' }}>
            À propos
          </a>
        </nav>

      </div>
    </header>
  );
}

export default Header;
