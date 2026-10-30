import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import styles from "./Wishlist.module.css";
import { initNode02Auth } from "../utils/auth";

export default function Wishlist() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const cleanup = initNode02Auth();

    return cleanup;
  }, []);

  async function loadGifts() {
    const { data, error } = await supabase
      .from("gifts")
      .select("*")
      .order("id");

    if (error) {
      setError("Не удалось загрузить реестр.");
    } else {
      setGifts(data);
      setError("");
    }

    setLoading(false);
  }

  useEffect(() => {
    loadGifts();

    const channel = supabase
      .channel("wishlist-live")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "gifts",
        },
        loadGifts,
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function reserveGift(id) {
    setBusyId(id);
    setError("");

    const { data, error } = await supabase.rpc("reserve_gift", { gift_id: id });

    if (error) {
      setError("Ошибка бронирования. Попробуй ещё раз.");
    } else if (!data) {
      setError("Эту позицию уже забронировали.");
    }

    await loadGifts();
    setBusyId(null);
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.system}>DELTA GROUP</p>
        <p className={styles.node}>NODE 02 // WISHLIST</p>
        <h1>Список желаемого</h1>
        <p className={styles.message}>
          Реестр доступных объектов. Выбирай внимательно.
        </p>
      </header>
        <p className={styles.message}>
            P.S. если возникли проблемы вот адекватный сайт <br></br> followish.io/mywishlist/yhmwilnozq67qz
        </p>
      {loading && <p>Подключение к реестру...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && (
        <section className={styles.grid}>
          {gifts.map((gift) => (
            <article className={styles.card} key={gift.id}>
              <p className={styles.asset}>{gift.id.toUpperCase()}</p>

              {gift.image_url && (
                <img
                  className={styles.image}
                  src={gift.image_url}
                  alt={gift.title}
                />
              )}

              <h2>{gift.title}</h2>
              <p>{gift.description}</p>

              {gift.price && <p className={styles.price}>{gift.price}</p>}

              <div className={styles.actions}>
                {gift.product_url && (
                  <a href={gift.product_url} target="_blank" rel="noreferrer">
                    OPEN DETAILS ↗
                  </a>
                )}

                <button
                  type="button"
                  disabled={gift.is_reserved || busyId !== null}
                  onClick={() => reserveGift(gift.id)}
                >
                  {gift.is_reserved
                    ? "RESERVED"
                    : busyId === gift.id
                      ? "PROCESSING..."
                      : "RESERVE"}
                </button>
              </div>

              {gift.is_reserved && (
                <p className={styles.reserved}>[ ОБЪЕКТ УЖЕ ЗАНЯТ ]</p>
              )}
            </article>
          ))}
        </section>
      )}

      <footer className={styles.footer}>DELTA GROUP // END OF REGISTRY</footer>
      <p className={styles.devtoolsNotice}>
        [ SYSTEM NOTICE ]<br />
        Обнаружен скрытый канал передачи данных.
        <br />
        Для продолжения откройте панель DevTools.
      </p>
    </main>
  );
}
