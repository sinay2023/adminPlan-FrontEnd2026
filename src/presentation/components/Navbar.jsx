import { FaHome, FaSignInAlt } from "react-icons/fa";
import logo from "../../assets/logo_qait.png";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="logo-container">
        <img className="logo-img" src={logo} alt="logo" />
      </div>
    </header>
  );
}

export default Navbar;
