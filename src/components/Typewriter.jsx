
import { useEffect, useState } from "react";
import styles from "./Typewriter.module.css";

function Typewriter({ text, speed = 40, delay = 0 }) {
  const [visibleText, setVisibleText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setVisibleText("");
    setIsTyping(true);

    let index = 0;
    let timer;

    const timeout = setTimeout(() => {
      timer = setInterval(() => {
        index++;
        setVisibleText(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(timer);
          setIsTyping(false);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(timer);
    };
  }, [text, speed, delay]);

  return (
    <span>
      {visibleText}
      {isTyping && (
        <span className={styles.cursor}>█</span>
      )}
    </span>
  );
}

export default Typewriter;
