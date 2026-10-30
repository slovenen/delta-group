
import { useEffect, useState } from "react";
import styles from "./ImageViewer.module.css";
import HintSystem from "./HintSystem";

function ImageViewer({ src, alt, filename }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className={styles.previewButton}
        onClick={() => setIsOpen(true)}
        aria-label="Open image viewer"
      >
        <img src={src} alt={alt} className={styles.preview} />
        <span className={styles.previewLabel}>
          OPEN TRANSMISSION ↗
        </span>
      </button>

      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
        >
          <div
            className={styles.viewer}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.toolbar}>
              <span className={styles.filename}>
                {filename}
              </span>

              <button
                type="button"
                className={styles.closeButton}
                onClick={() => setIsOpen(false)}
                aria-label="Close viewer"
              >
                CLOSE ×
              </button>
            </div>

            <div className={styles.imageArea}>
              <img src={src} alt={alt} className={styles.fullImage} />
            </div>

            <div className={styles.actions}>
              <a
                href={src}
                target="_blank"
                rel="noreferrer"
              >
                OPEN ORIGINAL ↗
              </a>
                <HintSystem />
              <a href={src} download={filename}>
                DOWNLOAD ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ImageViewer;
