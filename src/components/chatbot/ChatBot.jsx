import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot } from "lucide-react";
import ChatWindow from "./ChatWindow";
import { trackEvent } from "../../utils/analytics";

export default function ChatBot() {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    trackEvent(open ? "portfolio_assistant_close" : "portfolio_assistant_open");
    setOpen((current) => !current);
  };

  return (
    <>
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={toggle}
        className="fixed bottom-4 right-4 z-[9999] inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-500 px-3.5 py-3 text-xs font-bold text-slate-950 shadow-[0_8px_30px_rgba(242,184,75,0.24)] transition hover:bg-cyan-300 sm:bottom-6 sm:right-6 sm:px-4"
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-controls="portfolio-assistant-window"
        aria-expanded={open}
      >
        <Bot size={18} />
        <span className="hidden sm:inline">Portfolio Assistant</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <ChatWindow close={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
