// A clock that keeps the reader's own time in its 3D view: set once a second, on the second, and only while it is in sight. Loaded only for `time="now"`.
import { type ClockModel, setClock } from "../clock.ts";

interface Ticking {
  readonly device: ClockModel | null;
  readonly visible: boolean;
  wake(): void;
}

/** Sets the view's clock now and every second from now on. Returns what stops it. */
export function keepTime(view: Ticking): () => void {
  let timer = 0;
  const tick = () => {
    if (view.visible && view.device && setClock(view.device, new Date()) > 0) view.wake();
    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  };
  tick();
  return () => window.clearTimeout(timer);
}
