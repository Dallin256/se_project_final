import close from "../assets/x.svg";

import "../blocks/ModalWithForm.css";
import "../blocks/overlay.css";

export default function ModalWithForm({
  modalModifer,
  modalContent,
  closeAllModals,
  isOpen,
}) {
  const modalClasses = ["ModalWithForm ", modalModifer]
    .filter(Boolean)
    .join("");
  return (
    <div
      id="modalOverlay"
      className={`popup ${isOpen ? "overlay overlay_active" : "overlay"}`}
    >
      {" "}
      <div className={modalClasses}>
        <div>{modalContent}</div>
        <button
          onClick={() => {
            closeAllModals();
          }}
          className="ModalWithForm__close-button"
        >
          <img src={close} />
        </button>
      </div>
    </div>
  );
}
