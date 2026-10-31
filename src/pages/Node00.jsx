import { useEffect, useState } from "react";
import operatives from "../data/operatives";
import Footer from "../components/Footer";
import styles from "../App.module.css";
import Typewriter from "../components/Typewriter";

function Node00() {
  const [authStep, setAuthStep] = useState(0);
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState(false);
  const [code, setCode] = useState("");
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const token = params.get("access");
  const operative = operatives[token];

  useEffect(() => {
    if (!authorized || authStep >= 4) {
      return;
    }

    const timer = setTimeout(() => {
      setAuthStep((step) => step + 1);
    }, 1200);

    return () => clearTimeout(timer);
  }, [authorized, authStep]);

  if (!operative) {
    return (
      <main>
        <h1>DELTA GROUP</h1>
        <p>INVALID ACCESS</p>
        <Footer status="INVALID ACCESS" />
      </main>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (code.trim().toUpperCase() === "HELLO") {
      setAuthorized(true);
      setError(false);
    } else {
      setError(true);
    }
  }
  if (authorized) {
    // if (!localStorage.getItem("node00SolvedAt")) {
    //   localStorage.setItem("node00SolvedAt", String(Date.now()));
    // }
    return (
      <main className={styles.main}>
        <header className={styles.header}>
          <h1>DELTA GROUP</h1>
          <p>SECURE ACCESS TERMINAL</p>
        </header>

        <section className={styles.section}>
          <p className={styles.systemMessage}>
            <Typewriter text="VERIFYING CREDENTIALS..." speed={35} />
          </p>

          {authStep >= 1 && (
            <p className={styles.systemMessage}>
              <Typewriter text="ACCESS ACCEPTED" speed={50} />
            </p>
          )}

          {authStep >= 2 && (
            <p className={styles.systemMessage}>
              <Typewriter text="IDENTITY CONFIRMED" speed={45} />
            </p>
          )}

          {authStep >= 3 && (
            <p className={styles.systemMessage}>
              <Typewriter text={`OPERATIVE #${operative.number}`} speed={50} />
            </p>
          )}

          {authStep >= 4 && (
            <div className={styles.connection}>
              <p className={styles.systemMessage}>
                <Typewriter text="INITIALIZATION COMPLETE" speed={40} />
              </p>

              <a
                className={styles.connectButton}
                href="/#/node/01"
                target="_blank"
                rel="noreferrer"
              >
                CONNECT
              </a>
            </div>
          )}
        </section>

        <Footer status="AUTHORIZED" />
      </main>
    );
  }
  return (
    <main>
      <header>
        <h1>DELTA GROUP</h1>
        <p>PROJECT 3301</p>
      </header>

      <section>
        <p>INCOMING TRANSMISSION</p>
        <code>48 45 4C 4C 4F</code>

        <div>
          <form onSubmit={handleSubmit}>
            <p htmlFor="access-code">ENTER ACCESS CODE</p>

            <input
              id="access-code"
              type="text"
              placeholder="Enter code..."
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />

            <button type="submit">SUBMIT</button>

            {error && <p>ACCESS DENIED</p>}
          </form>
        </div>
      </section>
      <Footer status="LOCKED" />
    </main>
  );
}

export default Node00;
