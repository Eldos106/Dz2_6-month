import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "15px", padding: "10px", background: "#f0f0f0" }}>
      <Link to="/">Главная</Link>
      <Link to="/posts">Посты</Link>
      <Link to="/users">Пользователи</Link>
      <Link to="/cats">Котики</Link>
    </nav>
  );
}

export default Navbar;
