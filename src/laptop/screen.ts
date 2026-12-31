import type {
  LaptopScreen,
  LaptopShot,
  LaptopShotFrame,
  Point,
} from "@/src/types.ts";

export type PagePainter = (frame: LaptopShotFrame) => HTMLCanvasElement;

const PAGE_WIDTH = 1920;
const PAGE_HEIGHT = 1200;
const CORNER_RADIUS = 26;
const MENU_BAR = 44;
const TOOLBAR = 76;
const PAGE_TOP = MENU_BAR + TOOLBAR;
const PAGE_VISIBLE = PAGE_HEIGHT - PAGE_TOP;
export const UI_FONT = '-apple-system, "Helvetica Neue", Arial, sans-serif';
const MENU_WORDS = [
  "Browser",
  "File",
  "Edit",
  "View",
  "History",
  "Bookmarks",
  "Window",
  "Help",
];
const TRAFFIC_LIGHTS = ["#ff5f57", "#febc2e", "#28c840"];
const CURSOR_SCALE = 5;
const CURSOR_OUTLINE = new Path2D(
  "M0 0 0 17 4 13 7 20 10 19 7 12 12 12Z",
);

function drawMenuBar(context: CanvasRenderingContext2D): void {
  context.fillStyle = "#1b1b1d";
  context.fillRect(0, 0, PAGE_WIDTH, MENU_BAR);
  context.fillStyle = "#e9e9ea";
  context.textAlign = "left";
  context.textBaseline = "middle";

  let left = 34;
  MENU_WORDS.forEach((word, index) => {
    context.font = `${index === 0 ? 700 : 500} 21px ${UI_FONT}`;
    context.fillText(word, left, MENU_BAR / 2 + 1);
    left += context.measureText(word).width + 30;
  });

  context.fillStyle = "#000000";
  context.beginPath();
  context.roundRect(PAGE_WIDTH / 2 - 100, -12, 200, MENU_BAR + 4, 12);
  context.fill();
  context.fillStyle = "#0d0f1a";
  context.beginPath();
  context.arc(PAGE_WIDTH / 2, MENU_BAR / 2 - 2, 6, 0, Math.PI * 2);
  context.fill();
}

function drawToolbar(context: CanvasRenderingContext2D, address: string): void {
  const top = MENU_BAR;
  context.fillStyle = "#ececee";
  context.fillRect(0, top, PAGE_WIDTH, TOOLBAR);
  context.fillStyle = "#c9c9cc";
  context.fillRect(0, top + TOOLBAR - 1, PAGE_WIDTH, 1);

  TRAFFIC_LIGHTS.forEach((colour, index) => {
    context.fillStyle = colour;
    context.beginPath();
    context.arc(40 + index * 32, top + TOOLBAR / 2, 10, 0, Math.PI * 2);
    context.fill();
  });

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.roundRect(PAGE_WIDTH / 2 - 420, top + 16, 840, TOOLBAR - 32, 12);
  context.fill();
  context.fillStyle = "#3a3a3c";
  context.font = `500 22px ${UI_FONT}`;
  context.textAlign = "center";
  context.fillText(address, PAGE_WIDTH / 2, top + TOOLBAR / 2 + 1);
}

function drawPage(
  context: CanvasRenderingContext2D,
  page: HTMLImageElement,
): void {
  const width = page.width * (PAGE_VISIBLE / page.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(
    page,
    (PAGE_WIDTH - width) / 2,
    PAGE_TOP,
    width,
    PAGE_VISIBLE,
  );
}

function paintDesktop(
  page: HTMLImageElement,
  address: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_WIDTH;
  canvas.height = PAGE_HEIGHT;
  const context = canvas.getContext("2d");
  if (context === null) throw new Error("2D canvas is unavailable");

  context.beginPath();
  context.roundRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, CORNER_RADIUS);
  context.clip();
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);

  drawMenuBar(context);
  drawToolbar(context, address);
  drawPage(context, page);
  return canvas;
}

function drawClick(
  context: CanvasRenderingContext2D,
  { x, y }: Point,
  age: number,
  colour: string,
): void {
  context.save();
  context.fillStyle = colour;
  context.lineWidth = 6 + 10 * (1 - age);
  context.strokeStyle = colour;

  context.beginPath();
  context.arc(x, y, 18 + 72 * age, 0, Math.PI * 2);
  context.globalAlpha = 0.3 * (1 - age);
  context.fill();
  context.globalAlpha = 1 - age * age;
  context.stroke();
  context.restore();
}

function drawCursor(context: CanvasRenderingContext2D, { x, y }: Point): void {
  context.save();
  context.translate(x, y);
  context.scale(CURSOR_SCALE, CURSOR_SCALE);

  context.lineJoin = "round";
  context.lineWidth = 2.6;
  context.shadowBlur = 14;
  context.shadowColor = "rgba(0, 0, 0, 0.35)";
  context.strokeStyle = "#ffffff";
  context.stroke(CURSOR_OUTLINE);

  context.fillStyle = "#111111";
  context.shadowColor = "transparent";
  context.fill(CURSOR_OUTLINE);
  context.restore();
}

function shotPainter(
  desktop: HTMLCanvasElement,
  page: HTMLImageElement,
  { h, w }: LaptopShot,
): PagePainter {
  const context = desktop.getContext("2d");
  if (context === null) throw new Error("2D canvas is unavailable");

  const height = h * (PAGE_WIDTH / w);
  const hidden = Math.max(height - PAGE_VISIBLE, 0);
  const clickColour = getComputedStyle(document.documentElement)
    .getPropertyValue("--diagram");

  return ({ clickAge, cursor, scrolled }) => {
    context.save();
    context.beginPath();
    context.rect(0, PAGE_TOP, PAGE_WIDTH, PAGE_VISIBLE);
    context.clip();
    context.drawImage(
      page,
      0,
      PAGE_TOP - scrolled * hidden,
      PAGE_WIDTH,
      height,
    );

    if (cursor) {
      const tip = {
        x: cursor.x * PAGE_WIDTH,
        y: PAGE_TOP + cursor.y * PAGE_VISIBLE,
      };

      if (clickAge > 0 && clickAge < 1) {
        drawClick(context, tip, clickAge, clickColour);
      }
      drawCursor(context, tip);
    }

    context.restore();
    return desktop;
  };
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${source}`));
    image.src = source;
  });
}

export async function loadScreen(
  { shot, src }: LaptopScreen,
  address: string,
): Promise<PagePainter> {
  const page = await loadImage(src);
  const desktop = paintDesktop(page, address);

  return shot ? shotPainter(desktop, page, shot) : () => desktop;
}

export function blankScreen(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_WIDTH;
  canvas.height = PAGE_HEIGHT;
  return canvas;
}

export function blendScreens(
  display: HTMLCanvasElement,
  from: HTMLCanvasElement,
  to: HTMLCanvasElement | undefined,
  amount: number,
): void {
  const context = display.getContext("2d");
  if (context === null) return;

  context.globalAlpha = 1;
  context.drawImage(from, 0, 0);
  if (to === undefined || amount === 0) return;

  context.globalAlpha = amount;
  context.drawImage(to, 0, 0);
}
