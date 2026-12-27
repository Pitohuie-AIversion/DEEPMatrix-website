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
    saveState() {}
    dispose() {}
  },
}));

afterEach(() => vi.unstubAllGlobals());

test("uses the decoded poster directly and draws only on changes in size", () => {
  vi.stubGlobal("window", { devicePixelRatio: 1 });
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
