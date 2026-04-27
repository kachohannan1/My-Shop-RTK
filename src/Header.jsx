import { Link } from "react-router";
import AddToCart from "./AddToCart";

const Header = () => {
  return (
    <header>
      <div className="logo">My Shop</div>
      <nav>
        <ul>
          <li>
         <Link to="/">Home</Link>
          </li>
          <li>
            <a href="#">Products</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
      <AddToCart/>
    </header>
  );
};
export default Header;
