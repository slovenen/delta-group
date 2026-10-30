import styles from "./Footer.module.css";

export default function Footer({ status }) {
  const handleExternalRedirect = () => {
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1";
  };
  return (
    <footer className={styles.footer}>
      <div>
        <span>NODE 00 / 04</span>
        <p className={styles.status}>STATUS: {status}</p>
      </div>

      <button onClick={handleExternalRedirect} type="button">ПОМОЩЬ</button>
    </footer>
  );
}
