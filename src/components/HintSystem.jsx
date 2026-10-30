
import { useEffect, useState } from "react";
import styles from "./HintSystem.module.css";

const hints = [
  {
    title: "HINT 01 // IMAGE",
    text: "Правда скрыта у всех на виду.",
    detail:
      "Темнота - не случайность. Скорректируйте то, что открывает изображение.",
  },
  {
    title: "HINT 02 // CIPHER",
    text: "Цезарь любит шифры.",
    detail:
      "Сдвиньтесь, чтобы превратить бессмыслицу в направление.",
  },
  {
    title: "HINT 03 // Who are you?",
    text: "Быть или не быть",
    detail: "Иногда стоит объеденить некоторые вещи что бы найти рещение",
  },
];

const STORAGE_KEY = "node01HintProgress";

const HINT_2_DELAY = 7 * 60 * 60 * 1000;
const HINT_3_DELAY = 16 * 60 * 60 * 1000;

function readProgress() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (
      saved &&
      Number.isInteger(saved.unlocked) &&
      saved.unlocked >= 0 &&
      saved.unlocked <= hints.length &&
      Number.isFinite(saved.startedAt)
    ) {
      return saved;
    }
  } catch {}

  return {
    unlocked: 0,
    startedAt: null,
  };
}

function formatTime(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return [hours, minutes, secs]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export default function HintSystem() {
  const [progress, setProgress] = useState(() => {
    const saved = readProgress();

    return {
      ...saved,
      startedAt: saved.startedAt ?? Date.now(),
    };
  });

  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(progress)
    );
  }, [progress]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const elapsed = now - progress.startedAt;

  // Первая подсказка доступна сразу.
  // Вторая — через 7 часов, третья — через 16 часов
  // после первого посещения NODE 01.
  let availableCount = 1;

  if (elapsed >= HINT_2_DELAY) {
    availableCount = 2;
  }

  if (elapsed >= HINT_3_DELAY) {
    availableCount = 3;
  }

  const hasHint = progress.unlocked > 0;

  const currentHint = hasHint
    ? hints[progress.unlocked - 1]
    : null;

  const ready = progress.unlocked < availableCount;

  let nextAt = null;

  if (progress.unlocked === 1) {
    nextAt = progress.startedAt + HINT_2_DELAY;
  } else if (progress.unlocked === 2) {
    nextAt = progress.startedAt + HINT_3_DELAY;
  }

  const countdown =
    nextAt === null
      ? null
      : Math.max(0, nextAt - now);

  function takeHint() {
    const currentTime = Date.now();
    const currentElapsed = currentTime - progress.startedAt;

    let available = 1;

    if (currentElapsed >= HINT_2_DELAY) {
      available = 2;
    }

    if (currentElapsed >= HINT_3_DELAY) {
      available = 3;
    }

    setNow(currentTime);

    if (progress.unlocked < available) {
      setProgress({
        ...progress,
        unlocked: progress.unlocked + 1,
      });
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
      >
        TAKE A HINT
      </button>

      {open && (
        <div
          className={styles.overlay}
          onClick={() => setOpen(false)}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hint-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ×
            </button>

            <p className={styles.label}>
              DELTA GROUP // INTELLIGENCE
            </p>

            {currentHint ? (
              <>
                <h2 id="hint-title">
                  {currentHint.title}
                </h2>

                <p className={styles.message}>
                  {currentHint.text}
                </p>

                <p className={styles.detail}>
                  {currentHint.detail}
                </p>
              </>
            ) : (
              <>
                <h2 id="hint-title">
                  HINT 01 // IMAGE
                </h2>

                <p className={styles.detail}>
                  The first hint is ready for retrieval.
                </p>
              </>
            )}

            {progress.unlocked < hints.length && (
              <div className={styles.timer}>
                <p>
                  {ready
                    ? "NEXT HINT AVAILABLE"
                    : "NEXT HINT IN"}
                </p>

                {countdown !== null && (
                  <strong>
                    {formatTime(countdown)}
                  </strong>
                )}

                <button
                  type="button"
                  className={styles.retrieve}
                  onClick={takeHint}
                  disabled={!ready}
                >
                  {progress.unlocked === 0
                    ? "REVEAL FIRST HINT"
                    : ready
                      ? "RETRIEVE NEXT HINT"
                      : "HINT LOCKED"}
                </button>
              </div>
            )}

            {progress.unlocked === hints.length && (
              <p className={styles.complete}>
                ALL INTELLIGENCE REPORTS RETRIEVED
              </p>
            )}
          </section>
        </div>
      )}
    </>
  );
}
