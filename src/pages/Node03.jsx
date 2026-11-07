import { useEffect, useState } from "react";
import styles from "./Node03.module.css";

const bootMessages = [
  "[ CONNECTION ESTABLISHED ]",
  "DELTA GROUP // NODE 03",
  "",
  "SUPERADMIN AUTHENTICATION REQUIRED",
  "Enter credentials to continue.",
];

const interceptMessages = [
  "[ ACCESS GRANTED ]",
  "SUPERADMIN SESSION INITIALIZED",
  "",
  "Reading incoming data...",
  "Incoming packet detected.",
  "Source: UNKNOWN",
  "Destination: UNKNOWN",
  "Decrypting packet...",
  "Packet decrypted successfully.",
  "",
  "================================",
  "[ INCOMING MESSAGE ]",
  "CLASSIFICATION: RESTRICTED",
  "OBJECT: DEAD DROP",
  "",
  "LOCATION:",
  "[ 47.229850° N, 39.711941° E ]",
  "",
  "MESSAGE FRAGMENT:",
  "[ ~@(/Вс̸̷тр̵̨еч̶̸а̵̨ н̸̴а̵з̶нач̷а̵н̷̨а̴̵ н̨̧а̴̨ 13.11 с̶м. в̵̧ к̶он̴ве̷р-@/..|]",
  "запомни: А — 1. Я — 33.",
  "================================",
  "",
  "[ WARNING ]",
  "UNAUTHORIZED ACCESS DETECTED",
  "SECURITY PROTOCOL ACTIVATED",
  "TERMINATING SESSION...",
  "",
  "CONNECTION LOST",
  "SESSION TERMINATED",
  "",
  "DEAD DROP STATUS: UNKNOWN",
];

export default function Node03() {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [stage, setStage] = useState("boot");
  const [error, setError] = useState("");
  const [warningActive, setWarningActive] = useState(false);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    let index = 0;
    let timeout;

    function showNext() {
      if (index >= bootMessages.length) {
        setStage("auth");
        return;
      }

      const message = bootMessages[index];
      if (message === "[ WARNING ]") {
        setGlitch(true);

        setTimeout(() => {
          setGlitch(false);
        }, 500);
      }

      setVisibleMessages((prev) => [...prev, message]);

      index++;
      timeout = setTimeout(showNext, 700);
    }

    timeout = setTimeout(showNext, 500);

    return () => clearTimeout(timeout);
  }, []);

  function authenticate(event) {
    event.preventDefault();
    setError("");

    if (username.trim() !== "delChop17_" || password !== "HELLOshakespeare") {
      setError("[ ACCESS DENIED ] INVALID CREDENTIALS");
      setPassword("");
      return;
    }

    setStage("intercept");

    let index = 0;
    let timeout;

    function showNext() {
      if (index >= interceptMessages.length) {
        setStage("terminated");
        return;
      }

      const message = interceptMessages[index];

      if (message === "[ WARNING ]") {
        setWarningActive(true);
      }

      if (message === "CONNECTION LOST") {
        setWarningActive(false);
      }

      setVisibleMessages((prev) => [...prev, message]);

      index++;

      const delay =
        message === "[ INCOMING MESSAGE ]"
          ? 2200
          : message === "[ WARNING ]"
            ? 3000
            : message === "TERMINATING SESSION..."
              ? 2000
              : 900;
      timeout = setTimeout(showNext, delay);
    }

    showNext();

    // Таймер продолжает работать независимо от повторного ввода.
    // При размонтировании страницы он будет очищен.
    window.node03Timeout = timeout;
  }

  useEffect(() => {
    return () => clearTimeout(window.node03Timeout);
  }, []);

  return (
    <main
      className={`${styles.page} ${
        warningActive ? styles.warningMode : ""
      } ${glitch ? styles.glitch : ""}`}
    >
      {" "}
      <header className={styles.header}>
        <p>DELTA GROUP</p>
        <p>NODE 03 // TERMINAL</p>
      </header>
      <section className={styles.terminal}>
        {visibleMessages.map(
          (message, index) =>
            message !== undefined && (
              <p
                key={index}
                className={
                  message.includes("WARNING") ||
                  message.includes("UNAUTHORIZED")
                    ? styles.warning
                    : message.includes("ACCESS GRANTED")
                      ? styles.system
                      : styles.message
                }
              >
                {message || "\u00A0"}
              </p>
            ),
        )}

        {stage === "auth" && (
          <form className={styles.authForm} onSubmit={authenticate}>
            <label>
              USERNAME
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="off"
                spellCheck="false"
                autoFocus
              />
            </label>

            <label>
              PASSWORD
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="off"
              />
            </label>

            <button type="submit">AUTHENTICATE</button>

            {error && <p className={styles.warning}>{error}</p>}
          </form>
        )}
        {stage !== "terminated" && <span className={styles.cursor}>█</span>}
      </section>
      <footer className={styles.footer}>
        DELTA GROUP // END OF TRANSMISSION
      </footer>
    </main>
  );
}
