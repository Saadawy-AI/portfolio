import { useEffect, useRef, useState } from "react";
import { Mic, Send, Trash2, X } from "lucide-react";
import { answerPortfolioQuestion } from "../../utils/portfolioAssistant";
import { trackEvent } from "../../utils/analytics";

const suggestions = [
  "Explain the EAQI platform",
  "Tell me about the distributed cluster",
  "What are his core skills?",
  "How can I contact Muhammad?",
];

const initialMessage = {
  sender: "bot",
  text: "Hello! I'm Muhammad's Portfolio Assistant. I can guide you through his projects, technical skills, training, and career interests.",
};

export default function ChatWindow({ close }) {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState("");
  const [voiceLanguage, setVoiceLanguage] = useState(() =>
    navigator.language?.toLowerCase().startsWith("ar") ? "ar-EG" : "en-US"
  );
  const chatRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [close]);

  useEffect(() => {
    const element = chatRef.current;
    if (element) element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => () => {
    recognitionRef.current?.stop?.();
  }, []);

  const sendMessage = (value) => {
    const question = String(value || "").trim();
    if (!question) return;

    const answer = answerPortfolioQuestion(question);
    setMessages((current) => [
      ...current,
      { sender: "user", text: question },
      { sender: "bot", text: answer },
    ]);
    setInput("");
    setNotice("");
    trackEvent("portfolio_assistant_question", { length: question.length });
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setNotice("Voice input is not supported in this browser. You can type your question instead.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = voiceLanguage;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) setInput(transcript);
    };
    recognition.onerror = () => setNotice("Voice input could not be started. Please type your question.");
    recognition.onend = () => {
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setNotice("Listening…");
    try {
      recognition.start();
    } catch {
      setNotice("Voice input is already active. Please try again in a moment.");
    }
  };

  const clearChat = () => {
    setMessages([{ ...initialMessage, text: "Conversation cleared. What would you like to know about Muhammad?" }]);
    setNotice("");
    trackEvent("portfolio_assistant_cleared");
  };

  return (
    <section
      id="portfolio-assistant-window"
      role="dialog"
      aria-modal="false"
      aria-label="Portfolio assistant"
      className="glass-surface assistant-window-enter fixed inset-x-3 bottom-20 z-[9999] flex h-[min(650px,calc(100dvh-6rem))] flex-col rounded-2xl border border-amber-300/20 bg-[#08111f]/[0.98] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:inset-x-auto sm:bottom-28 sm:right-8 sm:w-[390px] sm:p-4"
    >
      <header className="mb-3 flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
        <div>
          <h3 className="text-sm font-bold text-white">Portfolio Assistant</h3>
          <p className="mt-0.5 text-[11px] text-gray-500">Quick answers about projects and experience</p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={clearChat}
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
            aria-label="Clear conversation"
          >
            <Trash2 size={15} />
          </button>
          <button
            type="button"
            onClick={close}
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
            aria-label="Close assistant"
          >
            <X size={15} />
          </button>
        </div>
      </header>

      <div
        ref={chatRef}
        aria-live="polite"
        aria-relevant="additions text"
        className="min-h-0 flex-1 space-y-2.5 overflow-y-auto rounded-xl bg-black/20 p-3"
      >
        {messages.map((message, index) => (
          <div
            key={`${index}-${message.sender}`}
            dir="auto"
            className={`max-w-[92%] whitespace-pre-wrap break-words rounded-xl px-3 py-2.5 text-xs leading-5 sm:text-[13px] ${message.sender === "bot"
              ? "border border-cyan-400/10 bg-cyan-500/[0.08] text-gray-200"
              : "ml-auto bg-slate-700/80 text-white"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => sendMessage(item)}
            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-gray-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.08] hover:text-cyan-100"
          >
            {item}
          </button>
        ))}
      </div>

      {notice && <p role="status" className="mt-2 text-[11px] text-cyan-200/80">{notice}</p>}

      <form
        className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage(input);
        }}
      >
        <label className="sr-only" htmlFor="portfolio-assistant-input">Ask about Muhammad's portfolio</label>
        <input
          ref={inputRef}
          id="portfolio-assistant-input"
          dir="auto"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about a project or skill…"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-cyan-400/50"
        />
        <button
          type="button"
          onClick={() => setVoiceLanguage((current) => current === "ar-EG" ? "en-US" : "ar-EG")}
          className="rounded-xl border border-white/10 bg-black/30 px-2 py-2.5 text-[10px] font-bold text-gray-300 transition hover:border-amber-300/40 hover:text-amber-200"
          aria-label={`Switch voice language to ${voiceLanguage === "ar-EG" ? "English" : "Arabic"}`}
          title={`Voice language: ${voiceLanguage === "ar-EG" ? "Arabic" : "English"}`}
        >
          {voiceLanguage === "ar-EG" ? "AR" : "EN"}
        </button>
        <button
          type="button"
          onClick={startVoice}
          className="rounded-xl border border-white/10 bg-black/30 p-2.5 text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
          aria-label={`Use ${voiceLanguage === "ar-EG" ? "Arabic" : "English"} voice input`}
        >
          <Mic size={16} />
        </button>
        <button
          type="submit"
          disabled={!input.trim()}
          className="rounded-xl bg-cyan-500 p-2.5 text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send question"
        >
          <Send size={16} />
        </button>
      </form>
      <p className="mt-2 text-center text-[10px] text-gray-600">Answers are generated from the portfolio's published information.</p>
    </section>
  );
}
