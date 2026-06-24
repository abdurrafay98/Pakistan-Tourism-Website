import { useEffect, useState, useRef } from "react";
import "./../css/Hero.css";

export default function Hero() {
  const words = ["Heaven", "Paradise", "Wonder", "Beauty", "Dream"];

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I’m your travel assistant. Ask me anything about Pakistan 🇵🇰",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const chatRef = useRef(null);

  // TYPEWRITER
  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 120 : 200;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));

        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 800);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  // SEND MESSAGE (FIXED VERSION)
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input;

    // Add user message
    setMessages((prev) => [...prev, { role: "user", text: userText }]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userText }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.reply || "No response received.",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "⚠️ Failed to connect to AI assistant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // AUTO SCROLL
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, chatOpen]);

  return (
    <section className="hero" id="home">

      {/* LEFT */}
      <div className="hero-left">
        <span className="hero-tag">✦ Explore Pakistan</span>

        <h1>
          Pakistan is{" "}
          <span className="highlight typewriter">{text}</span>
        </h1>

        <p>
          Discover breathtaking mountains, valleys, lakes, and cultural heritage of Pakistan.
        </p>

        <div className="hero-buttons">
          <button className="btn primary">Explore Now</button>

          <button
            className="btn secondary"
            onClick={() => setShowPopup(true)}
          >
            Learn More
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <div className="image-card main-card">
          <img
            src="https://images.unsplash.com/photo-1635016288720-c52507b9a717"
            alt="Faisal Mosque"
          />
          <div className="card-title">Faisal Mosque</div>
        </div>

        <div className="image-card floating-card">
          <img
            src="https://images.unsplash.com/photo-1722082933604-288a1c130475"
            alt="Hunza"
          />
          <div className="card-title">Hunza Valley</div>
        </div>
      </div>

      {/* CHATBOT */}
      <div className="chatbot">
        <div
          className="chatbot-toggle"
          onClick={() => setChatOpen(!chatOpen)}
        >
          💬
        </div>

        {chatOpen && (
          <div className="chatbot-box">
            <div className="chatbot-header">
              Travel Bot
              <span onClick={() => setChatOpen(false)}>✖</span>
            </div>

            <div className="chatbot-messages" ref={chatRef}>
              {messages.map((msg, i) => (
                <div key={i} className={`msg ${msg.role}`}>
                  {msg.text}
                </div>
              ))}

              {loading && <div className="msg bot">Typing...</div>}
            </div>

            <div className="chatbot-input">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Pakistan..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button onClick={sendMessage} disabled={loading}>
                Send
              </button>
            </div>
          </div>
        )}
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div
            className="popup-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Pakistan 🇵🇰</h2>
            <p>
              A land of mountains, rivers, deserts, and rich culture.
            </p>

            <button onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
}