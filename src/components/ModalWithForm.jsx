import close from "../assets/x.svg";
export default function ModalWithForm({
  title,
  body,
  buttonText,
  alternateLink,
}) {
  return (
    <div>
      <div>
        <h1>{title}</h1>
        <div>{body}</div>
        <div>
          <button>{buttonText}</button>
          <div>{alternateLink}</div>
        </div>
      </div>
      <img src={close} />
    </div>
  );
}
