import styles from "../App.module.css";
import Footer from "../components/Footer";
import ImageViewer from "../components/ImageViewer";
import TerminalPuzzle from "../components/TerminalPuzzle";

function Node01() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>DELTA GROUP</h1>
        <p>NODE 01 // IMAGE ANALYSIS</p>
      </header>

      <section className={styles.section}>
        <p className={styles.systemMessage}>ВХ0ДЯЩАЯ ПЕРЕДАЧА ДАННЫХ</p>

        <p>0бнаружено неопознанное изображение.</p>

        <p>Изучите доступные данные. Определите, что скрыто в этой передаче.</p>

        <ImageViewer
          src="/images/node01-transmission.png"
          alt="Recovered transmission image"
          filename="node01-transmission.png"
        />
      </section>
        <TerminalPuzzle />
      <Footer status="LOCKED" />
    </main>
  );
}

export default Node01;
