type Umami = { track: (event: string, data?: Record<string, string>) => void };

/** Counts an action in Umami. Never pass names, emails or anything a visitor typed. */
export function track(event: string, data?: Record<string, string>) {
  (window as Window & { umami?: Umami }).umami?.track(event, data);
}

/** Counts every "Book a call" click on the site, with the page it came from. */
export function trackCallClicks() {
  document.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest?.('a[href^="https://cal.com/heydots"]')) track('book-call-click', { page: window.location.pathname });
  });
}
