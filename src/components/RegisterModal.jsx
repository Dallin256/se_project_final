import useForm from "../hooks/useForm";

import "./user-modal.css";

import ModalWithForm from "./ModalWithForm";

export default function RegisterModal({
  isOpen,
  altOpen,
  closeAllModals,
  activeModal,
}) {
  const { values, handleChange, handleReset } = useForm({
    email: "",
    password: "",
    username: "",
  });
  function RegisterModalContent() {
    return (
      <>
        <h1 className="user-modal__title">Sign Up</h1>{" "}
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
          <label className="user-modal__form-label">
            Username
            <input
              className="user-modal__form-input"
              name="username"
              placeholder="Enter your Username"
              value={values.username}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <button className="user-modal__button">Sign up</button>
        <div className="user-modal__bottom">
          <p>or </p>
          <button
            className="user-modal__bottom-link"
            onClick={() => {
              closeAllModals();
              altOpen();
            }}
          >
            {" "}
            Sign in
          </button>
        </div>
      </>
    );
  }
  return (
    <ModalWithForm
      closeAllModals={closeAllModals}
      modalModifer={"user-modal__register"}
      modalContent={<RegisterModalContent />}
      isOpen={isOpen}
      activeModal={activeModal}
    />
  );
}
