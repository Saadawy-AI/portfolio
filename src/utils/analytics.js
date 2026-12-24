export function trackEvent(action, details = {}) {
  if (typeof window === "undefined") return;

  const event = {
    action,
    details,
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", action, details);
  }

  window.va?.("event", { name: action, data: details });

  window.dispatchEvent(new CustomEvent("portfolio:event", { detail: event }));
}
