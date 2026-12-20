import * as THREE from "three";
import gsap from "gsap";

type StandardMesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

function isStandardMesh(object: THREE.Object3D | undefined): object is StandardMesh {
  return object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial;
}

export function setCharTimeline(
  character: THREE.Object3D,
  camera: THREE.PerspectiveCamera,
  desktop: boolean
) {
  let monitor: StandardMesh | undefined;
  const monitorGroup = character.children.find((object) => object.name === "Plane004");
  for (const child of monitorGroup?.children ?? []) {
    if (!isStandardMesh(child)) continue;

    child.material.transparent = true;
    child.material.opacity = 0;
    if (child.material.name === "Material.027") {
      monitor = child;
      child.material.color.set("#FFFFFF");
    }
  }

  const screenLight = character.children.find((object) => object.name === "screenlight");
  if (isStandardMesh(screenLight)) {
    screenLight.material.transparent = true;
    screenLight.material.opacity = 0;
    screenLight.material.emissive.set("#C8BFFF");
    if (desktop) {
      gsap.timeline({ repeat: -1, repeatRefresh: true }).to(screenLight.material, {
        emissiveIntensity: () => Math.random() * 8,
        duration: () => Math.random() * 0.6,
        delay: () => Math.random() * 0.1,
      });
    }
  }
  const neckBone = character.getObjectByName("spine005");
  if (!desktop || !neckBone || !monitor || !isStandardMesh(screenLight)) return;
  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  tl1
    .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
    .to(camera.position, { z: 22 }, 0)
    .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

  tl2
    .to(
      camera.position,
      { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
      0
    )
    .to(".about-section", { y: "30%", duration: 6 }, 0)
    .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
    .fromTo(
      ".character-model",
      { pointerEvents: "inherit" },
      { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
      0
    )
    .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
    .to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
    .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
    .to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0)
    .fromTo(
      monitor.position,
      { y: -10, z: 2 },
      { y: 0, z: 0, delay: 1.5, duration: 3 },
      0
    )
    .fromTo(
      ".character-rim",
      { opacity: 1, scaleX: 1.4 },
      { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
      0.3
    );

  tl3
    .fromTo(
      ".character-model",
      { y: "0%" },
      { y: "-100%", duration: 4, ease: "none", delay: 1 },
      0
    )
    .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
}

export function setAllTimeline() {
  // Career, Research and Achievements all render `.career-section`. Scope each
  // animation to its own section element so every one triggers independently
  // (a bare ".career-section" selector would only ever match the first).
  const sections = gsap.utils.toArray<HTMLElement>(".career-section");

  sections.forEach((section) => {
    const timelineBar = section.querySelector(".career-timeline");
    const infoBoxes = section.querySelectorAll(".career-info-box");
    const dot = section.querySelector(".career-dot");

    const careerTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 50%",
        end: "bottom 30%",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    if (timelineBar) {
      careerTimeline
        .fromTo(
          timelineBar,
          { maxHeight: "0%" },
          { maxHeight: "100%", duration: 1, ease: "none" },
          0
        )
        .fromTo(timelineBar, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0);
    }

    if (infoBoxes.length) {
      careerTimeline.fromTo(
        infoBoxes,
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.5 },
        0
      );
    }

    if (dot) {
      careerTimeline.fromTo(
        dot,
        { animationIterationCount: "infinite" },
        {
          animationIterationCount: "1",
          delay: 0.3,
          duration: 0.1,
        },
        0
      );
    }

    if (window.innerWidth > 1024) {
      careerTimeline.fromTo(
        section,
        { y: 0 },
        { y: "20%", duration: 0.5, delay: 0.2 },
        0
      );
    } else {
      careerTimeline.fromTo(
        section,
        { y: 0 },
        { y: 0, duration: 0.5, delay: 0.2 },
        0
      );
    }
  });
}
