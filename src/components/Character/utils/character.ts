import * as THREE from "three";
import { DRACOLoader, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (signal: AbortSignal) => {
    let blobUrl: string | undefined;
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      signal.throwIfAborted();
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      const gltf = await loader.loadAsync(blobUrl);
      signal.throwIfAborted();

      const character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);
      character.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = false;
          child.receiveShadow = false;
          child.frustumCulled = true;
          if (child.material && !Array.isArray(child.material)) {
            child.material.precision = "mediump";
          }
        }
      });

      for (const name of ["footR", "footL"]) {
        const foot = character.getObjectByName(name);
        if (foot) foot.position.y = 3.36;
      }
      return gltf;
    } finally {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      dracoLoader.dispose();
    }
  };

  return { loadCharacter };
};

export default setCharacter;
