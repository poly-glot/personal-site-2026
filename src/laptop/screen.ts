const PAGE_WIDTH = 1920;
const PAGE_HEIGHT = 1200;
const CORNER_RADIUS = 26;
const MENU_BAR = 44;
const TOOLBAR = 76;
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
  const top = MENU_BAR + TOOLBAR;
  const height = PAGE_HEIGHT - top;
  const width = page.width * (height / page.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(page, (PAGE_WIDTH - width) / 2, top, width, height);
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

export function loadScreen(
  source: string,
  address: string,
): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(paintDesktop(image, address));
    image.onerror = () => reject(new Error(`Could not load ${source}`));
    image.src = source;
  });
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
