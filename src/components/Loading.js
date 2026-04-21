// Loader.jsx
// import "./loader.css";
import "../components/Loading.css"
export default function Loading({ fadeOut }) {
  return (
    <div className={`loader-overlay ${fadeOut ? "fade-out" : ""}`}>
      <div className="logo">HESHAM</div>
      <div className="spinner"></div>
      <p>Welcome to my Portfolio</p>
    </div>
  );
}