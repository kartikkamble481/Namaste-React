import { LOGO_URL } from "./utils/constant";

const Header = () => {
  return (
    <div className="header-container">
      <div className="logo">
        <img
          src={LOGO_URL}
          alt="Logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};


export default Header;