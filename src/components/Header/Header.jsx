import "./Header.css";

export default function Header({ currentUser, openSignInModal }) {
  if (currentUser) {
    return (
      <div className="Header">
        <div className="Header__title-box">NewsExplorer</div>
        <a className="Header__home-link_signed-in">Home</a>
        <a className="Header__saved-articles-link">Saved Articles</a>
        <button className="Header__sign-out"></button>
      </div>
    );
  }
  return (
    <div className="Header">
      <div className="Header__title-box">NewsExplorer</div>
      <a className="Header__home-link">Home</a>
      <button onClick={openSignInModal} className="Header__sign-in">
        Sign In
      </button>
    </div>
  );
}
