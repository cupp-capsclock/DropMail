import logo from "../assets/logo.webp";

export default function Logo({ size = 36, text = true }) {
  return (
    <span className="logo">
      <img src={logo} width={size} height={size} alt="DropMail" />
      {text && <span className="logo-text">DropMail</span>}
    </span>
  );
}
