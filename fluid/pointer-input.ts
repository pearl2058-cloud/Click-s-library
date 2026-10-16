export interface StirInput {
  active: boolean;
  from: [number, number];
  to: [number, number];
  velocity: [number, number];
  consumeStep(): void;
  dispose(): void;
}

export interface StirInputOptions {
  listenToWindow?: boolean;
}

export function installStirInput(
  canvas: HTMLCanvasElement,
  options?: StirInputOptions
): StirInput {
  let activePointer: number | undefined;
  let from: [number, number] = [0.5, 0.5];
  let to: [number, number] = [0.5, 0.5];
  let velocity: [number, number] = [0, 0];
  let lastTime = 0;
  let decay = 0;
  const previousTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = "none";

  const point = (event: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    const w = r.width > 0 ? r.width : (typeof window !== "undefined" ? window.innerWidth : 1);
    const h = r.height > 0 ? r.height : (typeof window !== "undefined" ? window.innerHeight : 1);
    return [
      Math.max(0, Math.min(1, (event.clientX - r.left) / Math.max(1, w))),
      Math.max(
        0,
        Math.min(1, 1 - (event.clientY - r.top) / Math.max(1, h))
      ),
    ];
  };

  const down = (event: PointerEvent) => {
    if (!event.isPrimary || activePointer !== undefined) return;
    if (!options?.listenToWindow && canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {}
    }
    activePointer = event.pointerId;
    from = to = point(event);
    lastTime = event.timeStamp;
    velocity = [0, 0];
    decay = 4;
  };

  const move = (event: PointerEvent) => {
    if (!event.isPrimary) return;
    const next = point(event);
    if (lastTime === 0) {
      from = to = next;
      lastTime = event.timeStamp;
      decay = 4;
      return;
    }
    const dt = Math.max(
      0.004,
      Math.min(0.05, (event.timeStamp - lastTime) / 1000)
    );
    from = to;
    to = next;
    velocity = [
      Math.max(-2.5, Math.min(2.5, (to[0] - from[0]) / dt)),
      Math.max(-2.5, Math.min(2.5, (to[1] - from[1]) / dt)),
    ];
    lastTime = event.timeStamp;
    decay = 4;
  };

  const up = (event: PointerEvent) => {
    if (!event.isPrimary || event.pointerId !== activePointer) return;
    try {
      if (canvas.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    } catch {}
    activePointer = undefined;
    decay = 4;
  };

  const leave = () => {
    if (activePointer === undefined) {
      lastTime = 0;
      decay = 0;
    }
  };

  const target: EventTarget =
    options?.listenToWindow && typeof window !== "undefined" ? window : canvas;

  target.addEventListener("pointerdown", down as EventListener, { passive: true });
  target.addEventListener("pointermove", move as EventListener, { passive: true });
  target.addEventListener("pointerup", up as EventListener, { passive: true });
  target.addEventListener("pointercancel", up as EventListener, { passive: true });
  if (target === canvas) {
    canvas.addEventListener("pointerleave", leave);
  } else {
    window.addEventListener("blur", leave);
  }

  return {
    get active() {
      return activePointer !== undefined || decay > 0;
    },
    get from() {
      return from;
    },
    get to() {
      return to;
    },
    get velocity() {
      return velocity;
    },
    consumeStep() {
      from = to;
      if (activePointer === undefined && decay > 0) {
        velocity = [velocity[0] * 0.45, velocity[1] * 0.45];
        decay--;
      }
    },
    dispose() {
      target.removeEventListener("pointerdown", down as EventListener);
      target.removeEventListener("pointermove", move as EventListener);
      target.removeEventListener("pointerup", up as EventListener);
      target.removeEventListener("pointercancel", up as EventListener);
      if (target === canvas) {
        canvas.removeEventListener("pointerleave", leave);
      } else {
        window.removeEventListener("blur", leave);
      }
      if (
        activePointer !== undefined &&
        canvas.hasPointerCapture?.(activePointer)
      ) {
        try {
          canvas.releasePointerCapture(activePointer);
        } catch {}
      }
      activePointer = undefined;
      canvas.style.touchAction = previousTouchAction;
    },
  };
}
