import { useState, useRef, useEffect } from "react";
import styles from "./TerminalPuzzle.module.css";

const WISHLIST_URL = "/#/wishlist";

const INITIAL_MESSAGES = [
  {
    type: "system",
    text: "DELTA GROUP // NODE 01",
  },
  {
    type: "system",
    text: "SECURE CHANNEL ESTABLISHED.",
  },
  {
    type: "delChop17_",
    text: "Назови пароль",
  },
];

export default function TerminalPuzzle() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [answer, setAnswer] = useState("");
  const [stage, setStage] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function addMessage(type, text) {
    setMessages((previous) => [...previous, { type, text }]);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const rawAnswer = answer.trim();

    if (!rawAnswer) return;

    addMessage("user", rawAnswer);
    setAnswer("");

    const normalized = rawAnswer.toLowerCase().replace(/\s+/g, "");

    if (stage === 0) {
      if (normalized === "shakespeare") {
        addMessage("delChop17_", "Верно. Автор установлен.");

        addMessage("system", "HAMLET · ACT I · SCENE 2 · CHARACTERS");

        addMessage(
          "delChop17_",
          "Порядок их первого появления. Первые буквы",
        );

        setStage(1);
      } else {
        addMessage("delChop17_", "Нет. Попробуй ещё.");
      }
    } else if (stage === 1) {
      if (normalized.toUpperCase() === "CCVLPHGHMB") { //пароль!
        addMessage("system", "IDENTITIES VERIFIED.");
        addMessage("delChop17_", "Неплохо, запомни самый первый и последний ответ, он поможет на следующем этапе");
        addMessage("system", "NODE 02 // ACCESS GRANTED");
        addMessage("system", "delChop17_ покинул сессию");

        setUnlocked(true);
        setStage(2);
      } else {
        addMessage("delChop17_", "Последовательность неверна. Попробуй ещё.");
      }
    }

    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  if (!isOpen) {
    return (
      <button
        className={styles.terminalLauncher}
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <span>
          <span className={styles.statusDot} />
          DELTA GROUP // NODE 01
        </span>

        <span> [ OPEN TERMINAL + ]</span>
      </button>
    );
  }
  return (
    <section className={styles.terminal}>
      <header className={styles.header}>
        <div className={styles.trafficLights}>
          <span />
          <span />
          <span />
        </div>

        <div className={styles.windowTitle}>delta@node01: ~</div>

        <div className={styles.headerStatus}>ENCRYPTED</div>
        <button
          className={styles.minimizeButton}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Свернуть терминал"
          title="Свернуть"
        >
          −
        </button>
      </header>

      <div
        className={styles.screen}
        aria-live="polite"
        aria-label="Диалог с терминалом"
      >
        {messages.map((message, index) => (
          <div
            className={`${styles.message} ${styles[message.type]}`}
            key={index}
          >
            <span className={styles.prefix}>
              {message.type === "user"
                ? "operative@delta:~$"
                : message.type === "delChop17_"
                  ? "delChop17_:"
                  : "[SYSTEM]"}
            </span>

            <span className={styles.messageText}>{message.text}</span>
          </div>
        ))}

        {unlocked && (
          <div className={styles.unlock}>
            <p>WISHLIST LOCATION FOUND.</p>

            <a href={WISHLIST_URL}>[ OPEN WISHLIST ]</a>
          </div>
        )}

        {stage < 2 && (
          <form className={styles.inputLine} onSubmit={handleSubmit}>
            <label htmlFor="terminal-answer">operative@delta:~$</label>

            <input
              id="terminal-answer"
              ref={inputRef}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              aria-label="Ответ на загадку"
              placeholder="введи ответ..."
              autoFocus
            />

            <button type="submit">ENTER</button>
          </form>
        )}

        <div ref={bottomRef} />
      </div>

      <footer className={styles.footer}>
        <span>NODE 01</span>
        <span>{unlocked ? "UNLOCKED" : "AUTHORIZATION REQUIRED"}</span>
      </footer>
    </section>
  );
}
