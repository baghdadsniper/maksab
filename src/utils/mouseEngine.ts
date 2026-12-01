export interface PointerSnapshot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  active: boolean;
  down: boolean;
  target: HTMLElement | null;
}

type PointerSubscriber = (state: PointerSnapshot) => void;

/**
 * Single shared mousemove + visibilitychange engine to guarantee 60fps
 * without stacking multiple window mouse listeners across sections.
 */
class SharedMouseEngine {
  private state: PointerSnapshot = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    speed: 0,
    active: false,
    down: false,
    target: null,
  };

  private subscribers = new Set<PointerSubscriber>();
  private initialized = false;
  private isPaused = false;

  private handleMove = (e: MouseEvent) => {
    const vx = this.state.active ? e.clientX - this.state.x : 0;
    const vy = this.state.active ? e.clientY - this.state.y : 0;
    this.state.x = e.clientX;
    this.state.y = e.clientY;
    this.state.vx = vx;
    this.state.vy = vy;
    this.state.speed = Math.hypot(vx, vy);
    this.state.active = true;
    this.state.target = e.target as HTMLElement | null;
    this.notify();
  };

  private handleDown = () => {
    this.state.down = true;
    this.notify();
  };

  private handleUp = () => {
    this.state.down = false;
    this.notify();
  };

  private handleLeave = () => {
    this.state.active = false;
    this.state.vx = 0;
    this.state.vy = 0;
    this.state.speed = 0;
    this.notify();
  };

  private handleVisibility = () => {
    this.isPaused = document.hidden;
  };

  private ensureListeners() {
    if (this.initialized || typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    this.initialized = true;
    window.addEventListener('mousemove', this.handleMove, { passive: true });
    window.addEventListener('mousedown', this.handleDown, { passive: true });
    window.addEventListener('mouseup', this.handleUp, { passive: true });
    document.addEventListener('mouseleave', this.handleLeave);
    document.addEventListener('visibilitychange', this.handleVisibility);
  }

  private notify() {
    if (this.isPaused) return;
    this.subscribers.forEach((cb) => cb(this.state));
  }

  public subscribe(cb: PointerSubscriber): () => void {
    this.ensureListeners();
    this.subscribers.add(cb);
    return () => {
      this.subscribers.delete(cb);
    };
  }

  public getSnapshot(): PointerSnapshot {
    return this.state;
  }

  public isHidden(): boolean {
    return this.isPaused;
  }
}

export const mouseEngine = new SharedMouseEngine();
