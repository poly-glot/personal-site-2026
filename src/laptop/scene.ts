import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { FUNCTION_ROW_DEPTH, KEY_ROWS } from "@/src/laptop/keyboard.ts";
import { UI_FONT } from "@/src/laptop/screen.ts";
import type { LaptopPose } from "@/src/types.ts";

export interface LaptopScene {
  dispose(): void;
  refreshScreen(): void;
  render(pose: LaptopPose): void;
  resize(width: number, height: number): void;
}

interface KeyPlacement {
  depth: number;
  label: string;
  width: number;
  x: number;
  z: number;
}

const WIDTH = 3.12;
const DEPTH = 2.21;
const BASE_THICKNESS = 0.11;
const FOOT_HEIGHT = 0.018;
const DECK = FOOT_HEIGHT + BASE_THICKNESS;
const LID_THICKNESS = 0.045;
const BEZEL = 0.045;
const SCREEN_WIDTH = WIDTH - BEZEL * 2;
const SCREEN_HEIGHT = DEPTH - BEZEL * 2;

const KEY_UNIT = 0.19;
const KEY_GAP = 0.022;
const KEY_HEIGHT = 0.012;
const KEYBOARD_WIDTH = 14.5 * KEY_UNIT;
const KEYBOARD_DEPTH = KEY_ROWS.reduce((sum, row) => sum + row.depth, 0);
const KEYBOARD_BACK = -0.93;
const KEYBOARD_Z = KEYBOARD_BACK + KEYBOARD_DEPTH / 2;
const LEGEND_SCALE = 2048 / KEYBOARD_WIDTH;

const TABLE_WIDTH = 60;
const TABLE_DEPTH = 24;
const TABLE_Z = -8.3;

const CAMERA_POSITION = new THREE.Vector3(0, 1.55, 9.6);
const CAMERA_TARGET = new THREE.Vector3(0, 0.78, 0);

const SCREEN_LIGHT_INTENSITY = 1.5;
const LEGEND_BRIGHTNESS = 0.85;
const SCREEN_BRIGHTNESS = 0.88;
const MARK_BRIGHTNESS = 2.6;

function drawCanvas(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context !== null) draw(context);
  return canvas;
}

function grainTexture(
  low: number,
  high: number,
  repeatX: number,
  repeatY: number,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(
    drawCanvas(256, 256, (context) => {
      const pixels = context.createImageData(256, 256);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const value = low + Math.random() * (high - low);
        pixels.data.set([value, value, value, 255], i);
      }
      context.putImageData(pixels, 0, 0);
    }),
  );
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  return texture;
}

function letterTexture(letter: string): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(
    drawCanvas(256, 256, (context) => {
      context.fillStyle = "#ffffff";
      context.font = `600 200px ${UI_FONT}`;
      context.textAlign = "center";
      context.textBaseline = "alphabetic";
      context.translate(128, 128);
      context.rotate(Math.PI);
      context.fillText(letter, 0, 72);
    }),
  );
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function contactShadowTexture(): THREE.CanvasTexture {
  return new THREE.CanvasTexture(
    drawCanvas(512, 512, (context) => {
      context.filter = "blur(26px)";
      context.fillStyle = "#ffffff";
      context.fillRect(96, 96, 320, 320);
    }),
  );
}

function roundedRect(
  width: number,
  depth: number,
  radius: number,
): THREE.Shape {
  const x = width / 2;
  const y = depth / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.quadraticCurveTo(x, -y, x, -y + radius);
  shape.lineTo(x, y - radius);
  shape.quadraticCurveTo(x, y, x - radius, y);
  shape.lineTo(-x + radius, y);
  shape.quadraticCurveTo(-x, y, -x, y - radius);
  shape.lineTo(-x, -y + radius);
  shape.quadraticCurveTo(-x, -y, -x + radius, -y);
  return shape;
}

function flatOnTop<T extends THREE.Object3D>(
  object: T,
  x: number,
  y: number,
  z: number,
): T {
  object.rotation.x = -Math.PI / 2;
  object.position.set(x, y, z);
  return object;
}

function faceDown<T extends THREE.Object3D>(
  object: T,
  y: number,
  z: number,
): T {
  object.rotation.x = Math.PI / 2;
  object.position.set(0, y, z);
  return object;
}

function layoutKeys(): KeyPlacement[] {
  const placements: KeyPlacement[] = [];
  let rowBack = 0;
  KEY_ROWS.forEach((row) => {
    let keyLeft = 0;
    row.keys.forEach((keyCap) => {
      const width = keyCap.units * KEY_UNIT;
      placements.push({
        depth: row.depth,
        label: keyCap.label,
        width,
        x: keyLeft + width / 2 - KEYBOARD_WIDTH / 2,
        z: KEYBOARD_BACK + rowBack + row.depth / 2,
      });
      keyLeft += width;
    });
    rowBack += row.depth;
  });
  return placements;
}

function legendFontSize(placement: KeyPlacement): number {
  if (placement.depth === FUNCTION_ROW_DEPTH) return 22;
  return placement.label.length > 2 ? 24 : 44;
}

function drawLegends(
  context: CanvasRenderingContext2D,
  placements: readonly KeyPlacement[],
): void {
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  placements.forEach((placement) => {
    context.font = `500 ${legendFontSize(placement)}px ${UI_FONT}`;
    context.fillText(
      placement.label,
      (placement.x + KEYBOARD_WIDTH / 2) * LEGEND_SCALE,
      (placement.z - KEYBOARD_BACK) * LEGEND_SCALE,
    );
  });
}

export function buildLaptopScene(
  canvas: HTMLCanvasElement,
  screenImage: HTMLCanvasElement,
): LaptopScene {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    canvas,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  RectAreaLightUniformsLib.init();

  const stage = new THREE.Scene();
  const roomReflection = new THREE.PMREMGenerator(renderer)
    .fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.copy(CAMERA_POSITION);
  camera.lookAt(CAMERA_TARGET);

  const aluminiumGrain = grainTexture(96, 160, 10, 7);
  const aluminium = new THREE.MeshStandardMaterial({
    bumpMap: aluminiumGrain,
    bumpScale: 0.35,
    color: 0x2b2c30,
    envMap: roomReflection,
    envMapIntensity: 0.22,
    metalness: 0.92,
    roughness: 1,
    roughnessMap: aluminiumGrain,
  });
  const keyPlastic = new THREE.MeshStandardMaterial({
    color: 0x070708,
    metalness: 0,
    roughness: 0.7,
    roughnessMap: grainTexture(150, 230, 3, 3),
  });
  const matteBlack = new THREE.MeshStandardMaterial({
    color: 0x020203,
    metalness: 0,
    roughness: 0.9,
  });
  const glossBlack = new THREE.MeshStandardMaterial({
    color: 0x010101,
    envMap: roomReflection,
    envMapIntensity: 0.12,
    metalness: 0.1,
    roughness: 0.4,
  });
  const trackpadMaterial = new THREE.MeshStandardMaterial({
    color: 0x232428,
    metalness: 0.6,
    roughness: 0.28,
  });

  const mirror = new Reflector(
    new THREE.PlaneGeometry(TABLE_WIDTH, TABLE_DEPTH),
    {
      color: 0x9a9fa6,
      textureHeight: 2048,
      textureWidth: 2048,
    },
  );
  stage.add(flatOnTop(mirror, 0, 0, TABLE_Z));

  const glassTop = new THREE.Mesh(
    new THREE.PlaneGeometry(TABLE_WIDTH, TABLE_DEPTH),
    new THREE.MeshStandardMaterial({
      color: 0x1a2026,
      metalness: 0,
      opacity: 0.6,
      roughness: 0.2,
      transparent: true,
    }),
  );
  glassTop.receiveShadow = true;
  stage.add(flatOnTop(glassTop, 0, 0.001, TABLE_Z));

  const laptop = new THREE.Group();
  stage.add(laptop);

  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(WIDTH * 1.3, DEPTH * 1.3),
    new THREE.MeshBasicMaterial({
      alphaMap: contactShadowTexture(),
      color: 0x000000,
      depthWrite: false,
      opacity: 0.7,
      transparent: true,
    }),
  );
  laptop.add(flatOnTop(contactShadow, 0, 0.003, 0));

  const base = new THREE.Mesh(
    new RoundedBoxGeometry(WIDTH, BASE_THICKNESS, DEPTH, 8, 0.05),
    aluminium,
  );
  base.position.y = FOOT_HEIGHT + BASE_THICKNESS / 2;
  base.castShadow = true;
  base.receiveShadow = true;
  laptop.add(base);

  const footGeometry = new THREE.CylinderGeometry(0.07, 0.07, FOOT_HEIGHT, 24);
  for (const [sideX, sideZ] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const foot = new THREE.Mesh(footGeometry, matteBlack);
    foot.position.set(
      sideX * (WIDTH / 2 - 0.22),
      FOOT_HEIGHT / 2,
      sideZ * (DEPTH / 2 - 0.2),
    );
    laptop.add(foot);
  }

  const portGeometry = new RoundedBoxGeometry(0.004, 0.028, 0.085, 2, 0.002);
  for (
    const [side, z] of [[-1, -0.78], [-1, -0.62], [-1, -0.4], [1, -0.78], [
      1,
      -0.5,
    ]]
  ) {
    const port = new THREE.Mesh(portGeometry, matteBlack);
    port.position.set(
      side * (WIDTH / 2 + 0.0005),
      FOOT_HEIGHT + BASE_THICKNESS / 2,
      z,
    );
    laptop.add(port);
  }

  const well = new THREE.Mesh(
    new THREE.ShapeGeometry(
      roundedRect(KEYBOARD_WIDTH + 0.05, KEYBOARD_DEPTH + 0.05, 0.035),
    ),
    matteBlack,
  );
  well.receiveShadow = true;
  laptop.add(flatOnTop(well, 0, DECK + 0.0006, KEYBOARD_Z));

  const placements = layoutKeys();
  const keyGeometries = new Map<string, THREE.ExtrudeGeometry>();
  placements.forEach((placement) => {
    const width = placement.width - KEY_GAP;
    const depth = placement.depth - KEY_GAP;
    const id = `${width.toFixed(4)}x${depth.toFixed(4)}`;
    if (!keyGeometries.has(id)) {
      keyGeometries.set(
        id,
        new THREE.ExtrudeGeometry(roundedRect(width, depth, 0.016), {
          bevelEnabled: true,
          bevelSegments: 2,
          bevelSize: 0.003,
          bevelThickness: 0.003,
          depth: KEY_HEIGHT,
        }),
      );
    }
    const key = new THREE.Mesh(keyGeometries.get(id), keyPlastic);
    key.castShadow = true;
    key.receiveShadow = true;
    laptop.add(flatOnTop(key, placement.x, DECK + 0.001, placement.z));
  });

  const legendTexture = new THREE.CanvasTexture(
    drawCanvas(
      2048,
      Math.round(KEYBOARD_DEPTH * LEGEND_SCALE),
      (context) => drawLegends(context, placements),
    ),
  );
  legendTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const legendMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    depthWrite: false,
    map: legendTexture,
    toneMapped: false,
    transparent: true,
  });
  const legends = new THREE.Mesh(
    new THREE.PlaneGeometry(KEYBOARD_WIDTH, KEYBOARD_DEPTH),
    legendMaterial,
  );
  laptop.add(
    flatOnTop(legends, 0, DECK + KEY_HEIGHT + 0.0055, KEYBOARD_Z),
  );

  const trackpad = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRect(1.34, 0.8, 0.04)),
    trackpadMaterial,
  );
  trackpad.receiveShadow = true;
  laptop.add(flatOnTop(trackpad, 0, DECK + 0.0008, 0.64));

  const hinge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, WIDTH * 0.78, 24),
    matteBlack,
  );
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, DECK + 0.012, -DEPTH / 2 + 0.03);
  laptop.add(hinge);

  const lid = new THREE.Group();
  lid.position.set(0, DECK + 0.02, -DEPTH / 2);
  laptop.add(lid);

  const shell = new THREE.Mesh(
    new RoundedBoxGeometry(WIDTH, LID_THICKNESS, DEPTH, 8, 0.02),
    aluminium,
  );
  shell.position.set(0, LID_THICKNESS / 2, DEPTH / 2);
  shell.castShadow = true;
  lid.add(shell);

  const glass = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRect(WIDTH - 0.016, DEPTH - 0.016, 0.05)),
    glossBlack,
  );
  lid.add(faceDown(glass, -0.001, DEPTH / 2));

  const screenTexture = new THREE.CanvasTexture(screenImage);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screenMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    map: screenTexture,
    toneMapped: false,
  });
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(SCREEN_WIDTH, SCREEN_HEIGHT),
    screenMaterial,
  );
  lid.add(faceDown(screen, -0.002, DEPTH / 2));

  const screenLight = new THREE.RectAreaLight(
    0xe6eeff,
    0,
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
  );
  screenLight.rotation.x = -Math.PI / 2;
  screenLight.position.set(0, -0.01, DEPTH / 2);
  lid.add(screenLight);

  const markMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    map: letterTexture("J"),
    toneMapped: false,
    transparent: true,
  });
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), markMaterial);
  lid.add(flatOnTop(mark, 0, LID_THICKNESS + 0.001, DEPTH / 2));

  const roomLight = new THREE.SpotLight(0xcfdcff, 300, 0, 0.4, 1, 2);
  roomLight.position.set(-3.5, 6.5, -4.5);
  roomLight.target.position.set(0, 0, 0.6);
  roomLight.castShadow = true;
  roomLight.shadow.bias = -0.0004;
  roomLight.shadow.mapSize.set(2048, 2048);
  roomLight.shadow.radius = 9;
  roomLight.shadow.blurSamples = 16;
  stage.add(roomLight, roomLight.target);

  const fill = new THREE.SpotLight(0xffffff, 22, 0, 0.3, 1, 2);
  fill.position.set(2.6, 4.2, 7);
  fill.target.position.set(0, 1, 0);
  stage.add(fill, fill.target);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(stage, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.35, 1));
  composer.addPass(new OutputPass());

  return {
    dispose() {
      renderer.dispose();
    },
    refreshScreen() {
      screenTexture.needsUpdate = true;
    },
    render(pose: LaptopPose) {
      laptop.rotation.y = Math.PI * (1 - pose.turn) - pose.drift;
      lid.rotation.x = -pose.lidAngle;
      screenMaterial.color.setScalar(SCREEN_BRIGHTNESS * pose.lit);
      screenLight.intensity = SCREEN_LIGHT_INTENSITY * pose.lit;
      legendMaterial.color.setScalar(LEGEND_BRIGHTNESS * pose.lit);
      markMaterial.color.setScalar(MARK_BRIGHTNESS * pose.wake * pose.sleep);
      composer.render();
    },
    resize(width: number, height: number) {
      renderer.setSize(width, height, false);
      composer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
  };
}
