import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Biblioteca Musical</Link>
      </nav>
    </header>
  );
}

export default Header;