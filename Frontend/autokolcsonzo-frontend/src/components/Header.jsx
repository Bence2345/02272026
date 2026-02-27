import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h1>Autókölcsönző</h1>
      <nav>
        <Link to="/">Autók</Link>
        <Link to="/add-rental">Új kölcsönzés</Link>
        <Link to="/rentals">Kölcsönzések</Link>
      </nav>
    </header>
  );
}