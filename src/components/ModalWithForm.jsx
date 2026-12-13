import close from "../assets/x.svg";

import "../blocks/ModalWithForm.css";
import "../blocks/overlay.css";

export default function ModalWithForm({ modalModifer, modalContent }) {
  const modalClasses = ["ModalWithForm ", modalModifer]
    .filter(Boolean)
    .join("");
  return (
    <div className="overlay">
      {" "}
      <div className={modalClasses}>
        <div>{modalContent}</div>
        <button className="ModalWithForm__close-button">
          <img src={close} />
        </button>
      </div>
    </div>
  );
}
