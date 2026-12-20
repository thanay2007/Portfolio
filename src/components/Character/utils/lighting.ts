import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene, rim: HTMLElement) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  scene.environmentIntensity = 0;
  const environmentReady = new RGBELoader()
    .setPath("/models/")
    .loadAsync("char_enviorment.hdr").then((texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>) {
    if (screenLight.material.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights(compact: boolean) {
    gsap.to(scene, {
      environmentIntensity: 0.64,
      duration: compact ? 0 : duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: compact ? 0 : duration,
      ease: ease,
    });
    gsap.to(rim, {
      y: compact ? "0%" : "55%",
      opacity: 1,
      delay: compact ? 0 : 0.2,
      duration: compact ? 0 : duration,
    });
  }

  function dispose() {
    gsap.killTweensOf([scene, directionalLight, rim]);
    void environmentReady.then(() => scene.environment?.dispose(), () => {});
  }

  return { environmentReady, setPointLight, turnOnLights, dispose };
};

export default setLighting;
