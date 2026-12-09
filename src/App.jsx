import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchQuote() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/quotes/random");

      if (!response.ok) {
        throw new Error("Không thể tải câu trích dẫn.");
      }

      const data = await response.json();
      setQuote(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Tự tải một câu khi trang mở lần đầu
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <main className="app">
      <h1>Random Quote Generator</h1>

      {/* Giữ vùng hiển thị ổn định khi đang tải */}
      <section className="quote-card" aria-live="polite" aria-busy={loading}>
        {loading ? (
          <p>Đang tải câu trích dẫn…</p>
        ) : quote ? (
          <>
            <blockquote>“{quote.quote}”</blockquote>
            <p className="author">— {quote.author}</p>
          </>
        ) : (
          <p>Chưa có câu trích dẫn.</p>
        )}
      </section>

      {error && <p className="error">{error}</p>}

      <button onClick={fetchQuote} disabled={loading}>
        {loading ? "Đang tải…" : "New Quote"}
      </button>
    </main>
  );
}

export default App;