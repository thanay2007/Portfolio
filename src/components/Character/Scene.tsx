import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/useLoading";
import { handleMouseMove, handleHeadRotation, handleTouchMove } from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import { setProgress } from "../utils/loadingProgress";

const desktopQuery = "(min-width: 1025px)";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement>(null);
  const hoverDiv = useRef<HTMLDivElement>(null);
  const rim = useRef<HTMLDivElement>(null);
  const { isLoading, setLoading } = useLoading();
  const showLoader = useRef(isLoading);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = canvasDiv.current;
    const hover = hoverDiv.current;
    const backlight = rim.current;
    if (!container || !hover || !backlight) return;

    const desktop = window.matchMedia(desktopQuery);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !desktop.matches || window.devicePixelRatio < 2,
        powerPreference: desktop.matches ? "high-performance" : "default",
      });
    } catch {
      if (showLoader.current) setLoading(100);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, desktop.matches ? 2 : 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.zoom = desktop.matches ? Math.min(1.1, camera.aspect * 0.65) : 1.1;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibilityObserver.observe(container);

    const light = setLighting(scene, backlight);
    const { loadCharacter } = setCharacter(renderer, scene, camera);
    const media = gsap.matchMedia();
    const progress = showLoader.current ? setProgress(setLoading) : undefined;
    const loaderTimeout = window.setTimeout(() => progress?.clear(), 12000);
    const load = new AbortController();
    let startTimer: number | undefined;
    let stopIntro: (() => void) | undefined;
    let removeHover: (() => void) | undefined;
    let mixer: THREE.AnimationMixer | undefined;
    let headBone: THREE.Object3D | undefined;
    let screenLight: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
    let modelReady = false;
    let contextLost = false;

    void Promise.all([loadCharacter(load.signal), light.environmentReady])
      .then(async ([gltf]) => {
        if (load.signal.aborted) return;
        const character = gltf.scene;
        const animations = setAnimations(gltf);
        removeHover = animations.hover(gltf, hover);
        mixer = animations.mixer;
        scene.add(character);
        headBone = character.getObjectByName("spine006");
        screenLight = character.getObjectByName("screenlight") as typeof screenLight;

        media.add({ desktop: desktopQuery, all: "all" }, (context) => {
          const wide = !!context.conditions?.desktop;
          setCharTimeline(character, camera, wide);
          if (wide) setAllTimeline();
        });

        window.clearTimeout(loaderTimeout);
        if (progress) await progress.loaded();
        if (load.signal.aborted) return;

        const start = () => {
          light.turnOnLights(!desktop.matches);
          stopIntro = animations.startIntro();
          modelReady = true;
          setReady(!contextLost);
        };
        if (progress && desktop.matches) {
          startTimer = window.setTimeout(start, 2500);
        } else {
          start();
        }
      })
      .catch((error) => {
        if (load.signal.aborted) return;
        console.warn("The 3D character could not load.", error);
        window.clearTimeout(loaderTimeout);
        progress?.clear();
      });

    let mouse = { x: 0, y: 0 };
    const updatePointer = (x: number, y: number) => { mouse = { x, y }; };
    const onMouseMove = (event: MouseEvent) => handleMouseMove(event, updatePointer);
    const onTouchMove = (event: TouchEvent) => handleTouchMove(event, updatePointer);
    const onTouchEnd = () => updatePointer(0, 0);
    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      setReady(false);
      progress?.clear();
    };
    const onContextRestored = () => {
      contextLost = false;
      setReady(modelReady);
    };

    document.addEventListener("mousemove", onMouseMove);
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchend", onTouchEnd);
    container.addEventListener("touchcancel", onTouchEnd);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    const clock = new THREE.Clock();
    let frame: number;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if (contextLost || (!desktop.matches && !visible)) return;

      mixer?.update(delta);
      if (headBone) {
        handleHeadRotation(headBone, mouse.x, mouse.y, 0.1, 0.2, THREE.MathUtils.lerp);
      }
      if (screenLight) light.setPointLight(screenLight);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      load.abort();
      progress?.cancel();
      window.clearTimeout(loaderTimeout);
      window.clearTimeout(startTimer);
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("touchcancel", onTouchEnd);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      removeHover?.();
      stopIntro?.();
      media.revert();
      light.dispose();
      scene.clear();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [setLoading]);

  return (
    <div className={ready ? "character-model character-model-ready" : "character-model"} ref={canvasDiv}>
      <div className="character-rim" ref={rim} />
      <div className="character-hover" ref={hoverDiv} />
    </div>
  );
};

export default Scene;
