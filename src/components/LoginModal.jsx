import useForm from "../hooks/useForm";

import "./user-modal.css";

import ModalWithForm from "./ModalWithForm";

export default function LoginModal({
  isOpen,
  closeAllModals,
  altOpen,
  activeModal,
}) {
  const { values, handleChange, handleReset } = useForm({
    email: "",
    password: "",
  });
  function LoginModalContent() {
    return (
      <>
        <h1 className="user-modal__title">Sign In</h1>{" "}
        <div className="user-modal__form-box">
          <label className="user-modal__form-label">
            Email
            <input
              className="user-modal__form-input"
              name="email"
              type="email"
              placeholder="Enter email"
              value={values.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="user-modal__form-label">
            Password
            <input
              className="user-modal__form-input"
              name="password"
              type="password"
              placeholder="Enter password"
              value={values.password}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <button className="user-modal__button">Sign in</button>
        <div className="user-modal__bottom">
          <p>or </p>
          <button
            onClick={() => {
              closeAllModals();
              altOpen();
            }}
            className="user-modal__bottom-link"
          >
            {" "}
            Sign up
          </button>
        </div>
      </>
    );
  }
  return (
    <ModalWithForm
      modalModifer={"user-modal__signin"}
      modalContent={<LoginModalContent />}
      isOpen={isOpen}
      closeAllModals={closeAllModals}
      activeModal={activeModal}
    />
  );
}
