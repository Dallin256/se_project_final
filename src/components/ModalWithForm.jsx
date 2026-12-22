import { useEffect, useRef } from "react";

import close from "../assets/x.svg";

import "../blocks/ModalWithForm.css";
import "../blocks/overlay.css";

export default function ModalWithForm({
  modalModifer,
  modalContent,
  closeAllModals,
  isOpen,
  activeModal,
}) {
  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeAllModals();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeAllModals]);

  const popupRef = useRef(null);
  const modalClasses = ["ModalWithForm ", modalModifer]
    .filter(Boolean)
    .join("");
  return (
    <div
      onClick={(e) => {
        if (e.target == popupRef.current) {
          closeAllModals();
        }
      }}
      id="modalOverlay"
      className={`${isOpen ? "overlay overlay_active" : "overlay"}`}
      ref={popupRef}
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
