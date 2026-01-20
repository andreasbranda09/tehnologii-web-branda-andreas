
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink> | 
      <NavLink to="/dashboard">Dashboard</NavLink> | 
      <NavLink to="/gallery">Galerie</NavLink> | 
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}
