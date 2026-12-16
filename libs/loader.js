import { GLTFLoader } from "./three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "./three.js-r132/examples/jsm/loaders/DRACOLoader.js";

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("./libs/draco/");
dracoLoader.preload();

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);

export function loadGLTF(path) {
  return loader.loadAsync(path);
}
