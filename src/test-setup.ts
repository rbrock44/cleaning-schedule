// jsdom has no layout, so offsetParent is always null and every element looks hidden.
// Report the parent for anything not hidden by an inline style or the hidden attribute.
Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  configurable: true,
  get(this: HTMLElement) {
    return this.isConnected && !this.closest('[hidden], [style*="display: none"]') ? this.parentElement : null;
  },
});

// Jasmine reset spies and timers between tests; Vitest needs telling.
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});
