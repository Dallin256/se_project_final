import "./Main.css";
import "../../blocks/search-form.css";

import phone from "../../assets/images/phone.png";
import dal from "../../assets/images/dal.png";

export default function Main() {
  return (
    <div className="Main">
      <div className="Main__search-overlay"></div>
      <img
        className="Main__banner"
        alt="Generic imgage of phone"
        src={phone}
      ></img>
      <div className="Main__search">
        <div className="Main__search-titleBox">
          <h1 className="Main__search-title">What's going on in the world?</h1>
          <h2 className="Main__search-subtitle">
            Find the latest news on any topic and save them in your personal
            account.
          </h2>
        </div>
        <form className="search-form">
          <input
            className="search-form__text-box"
            type="text"
            placeholder="Enter Topic"
          />
          <input
            className="search-form__submit"
            type="submit"
            onClick={(e) => {
              console.log(e);
            }}
          />
        </form>
      </div>
      <div className="Main__about">
        <div className="Main__about-author">
          <img src={dal} className="Main__about-author_img" />
        </div>
        <h3 className="Main__about-title">About the Author</h3>
        <div className="Main__about-details">
          <p>something something something</p>
          <p>something</p>
        </div>
      </div>
    </div>
  );
}
