import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { Bot } from "lucide-react";
import { trackEvent } from "../../utils/analytics";

const ChatWindow = lazy(() => import("./ChatWindow"));

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const buttonRef = useRef(null);

  const toggle = () => {
    trackEvent(open ? "portfolio_assistant_close" : "portfolio_assistant_open");
    if (!open) setHasOpened(true);
    setOpen((current) => !current);
  };

  const close = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        className="assistant-trigger fixed bottom-4 right-4 z-[9999] inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-500 px-3.5 py-3 text-xs font-bold text-slate-950 shadow-[0_8px_30px_rgba(242,184,75,0.24)] transition hover:bg-amber-300 sm:bottom-6 sm:right-6 sm:px-4"
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-controls="portfolio-assistant-window"
        aria-expanded={open}
      >
        <Bot size={18} />
        <span className="hidden sm:inline">Portfolio Assistant</span>
      </button>

      {open && hasOpened && (
          <Suspense
            fallback={
              <div
                role="status"
                aria-live="polite"
                className="glass-surface fixed inset-x-3 bottom-20 z-[9999] rounded-2xl p-5 text-center text-sm text-slate-300 sm:inset-x-auto sm:right-8 sm:w-[390px]"
              >
                Opening assistant…
              </div>
            }
          >
            <ChatWindow close={close} />
          </Suspense>
        )}
    </>
  );
}
