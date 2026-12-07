import "./Header.css";
import "./signIn.css";

export default function Header() {
  return (
    <div className="Header">
      <div className="Header__title-box">NewsExplorer</div>
      <a className="Header__home-link">Home</a>
      <button className="signIn">Sign In</button>
    </div>
  );
}
