import "./Footer.css";

import git from "../../assets/github.svg";
import linkedIn from "../../assets/linkedIn.svg";

export default function Footer() {
  return (
    <div className="Footer">
      <p className="Footer__copyright">© 2024 Supersite, Powered by News API</p>
      <div className="Footer__links">
        <a className="Footer__link-text">Home</a>
        <a className="Footer__link-text">TripleTen</a>
        <a className="Footer__link-icon">
          <img className="Footer__link-icon_img" src={git} />
        </a>
        <a className="Footer__link-icon Footer__link-icon_end">
          <img className="Footer__link-icon_img" src={linkedIn} />
        </a>
      </div>
    </div>
  );
}
