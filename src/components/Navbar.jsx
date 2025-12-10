import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav style={{ background: '#000', padding: '1rem', borderBottom: '1px solid #333' }}>
    <div className="container" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold', fontSize: '24px' }}>
        Movie Explorer
      </Link>
      <Link to="/" className="home-btn">
        Home
      </Link>
      <Link to="/favorites" style={{ color: 'white', textDecoration: 'none' }}>
        My List
      </Link>
    </div>
  </nav>
);

export default Navbar;