import { GLTFLoader } from "./three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "./three.js-r132/examples/jsm/loaders/DRACOLoader.js";

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("./libs/draco/");
dracoLoader.preload();

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

export function loadGLTF(url, onProgress) {
  return new Promise((resolve, reject) => {
    gltfLoader.load(url, resolve, onProgress, reject);
  });
}