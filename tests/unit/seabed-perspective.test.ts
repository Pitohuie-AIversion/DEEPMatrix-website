import type { PerspectiveCamera } from "three";
import { afterEach, expect, test, vi } from "vitest";
import { mountPerspective } from "../../src/components/sections/seabed-perspective";

const renderer = vi.hoisted(() => ({
  setPixelRatio: vi.fn(), setClearColor: vi.fn(), setSize: vi.fn(),
  render: vi.fn(), dispose: vi.fn(), forceContextLoss: vi.fn(),
}));

vi.mock("three", async (importOriginal) => ({
  ...await importOriginal<typeof import("three")>(),
  WebGLRenderer: class { constructor() { return renderer; } },
}));
vi.mock("three/examples/jsm/controls/OrbitControls.js", () => ({
  OrbitControls: class extends EventTarget {
    readonly position0;
    constructor(private camera: PerspectiveCamera) {
      super();
      this.position0 = camera.position.clone();
    }
    saveState() {}
    rotateLeft() {
      this.camera.position.x = 1;
      this.dispatchEvent(new Event("change"));
    }
    reset() {
      this.camera.position.copy(this.position0);
      // OrbitControls emits both a reset change and an update change.
      this.dispatchEvent(new Event("change"));
      this.dispatchEvent(new Event("change"));
    }
    update() {}
    dispose() {}
  },
}));

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function setup() {
  const resolution = new EventTarget();
  const display = { devicePixelRatio: 1, matchMedia: vi.fn(() => resolution) };
  vi.stubGlobal("window", display);
  let notify!: () => void;
  const disconnect = vi.fn();
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: () => void) { notify = callback; }
    observe() {}
    disconnect = disconnect;
  });
  const bounds = { width: 800, height: 480 };
  const canvas = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => bounds,
  }) as HTMLCanvasElement;
  const poster = { naturalWidth: 1380, naturalHeight: 768 } as HTMLImageElement;
  const dispose = mountPerspective(canvas, poster);
  return { bounds, canvas, display, dispose, disconnect, notify, poster, resolution };
}

test("uses the decoded poster directly and draws only on changes in size", () => {
  const { bounds, dispose, disconnect, notify, poster } = setup();
  const scene = renderer.render.mock.calls[0][0];
  expect(scene.children[0].material.map.image).toBe(poster);
  notify();
  expect(renderer.render).toHaveBeenCalledTimes(1);
  bounds.width = 720;
  notify();
  expect(renderer.setSize).toHaveBeenLastCalledWith(720, 480, false);
  expect(renderer.render).toHaveBeenCalledTimes(2);
  dispose();
  expect(disconnect).toHaveBeenCalledOnce();
  expect(renderer.dispose).toHaveBeenCalledOnce();
});

test("updates the capped pixel ratio even if CSS dimensions stay fixed", () => {
  const { display, dispose, notify, resolution } = setup();
  display.devicePixelRatio = 2;
  resolution.dispatchEvent(new Event("change"));
  expect(renderer.setPixelRatio).toHaveBeenLastCalledWith(2);
  notify();
  display.devicePixelRatio = 3;
  resolution.dispatchEvent(new Event("change"));
  expect(renderer.render).toHaveBeenCalledTimes(2);
  display.devicePixelRatio = 1;
  resolution.dispatchEvent(new Event("change"));
  expect(renderer.setPixelRatio).toHaveBeenLastCalledWith(1);
  expect(renderer.render).toHaveBeenCalledTimes(3);
  dispose();
  display.devicePixelRatio = 2;
  resolution.dispatchEvent(new Event("change"));
  expect(renderer.render).toHaveBeenCalledTimes(3);
});

test("coalesces control changes and cancels the last frame on disposal", () => {
  const request = vi.fn<(draw: FrameRequestCallback) => number>().mockReturnValue(17);
  const cancel = vi.fn();
  vi.stubGlobal("requestAnimationFrame", request);
  vi.stubGlobal("cancelAnimationFrame", cancel);
  const { canvas, dispose } = setup();
  const press = (key: string) => canvas.dispatchEvent(Object.assign(new Event("keydown"), { key }));
  press("ArrowLeft");
  press("ArrowLeft");
  expect(request).toHaveBeenCalledOnce();
  request.mock.calls[0][0](0);
  press("Home");
  expect(request).toHaveBeenCalledTimes(2);
  request.mock.calls[1][0](16);
  press("Home");
  expect(request).toHaveBeenCalledTimes(2);
  expect(renderer.render).toHaveBeenCalledTimes(3);
  press("ArrowLeft");
  dispose();
  expect(cancel).toHaveBeenCalledWith(17);
});
