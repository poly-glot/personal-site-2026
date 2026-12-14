import { useEffect, useRef } from "preact/hooks";
import type { WorkVideo } from "@/src/types.ts";
import styles from "./CaseVideo.module.css";

interface CaseVideoProps {
  autoPlay?: boolean;
  label: string;
  matchEdges?: boolean;
  video: WorkVideo;
}

const SAMPLE_WIDTH = 32;
const SAMPLE_HEIGHT = 18;

function edgeColour(pixels: Uint8ClampedArray): string {
  let red = 0;
  let green = 0;
  let blue = 0;
  let count = 0;

  for (let y = 0; y < SAMPLE_HEIGHT; y++) {
    for (let x = 0; x < SAMPLE_WIDTH; x++) {
      const onEdge = x === 0 || y === 0 || x === SAMPLE_WIDTH - 1 ||
        y === SAMPLE_HEIGHT - 1;
      if (!onEdge) continue;
      const i = (y * SAMPLE_WIDTH + x) * 4;
      red += pixels[i];
      green += pixels[i + 1];
      blue += pixels[i + 2];
      count++;
    }
  }

  return `rgb(${Math.round(red / count)}, ${Math.round(green / count)}, ${
    Math.round(blue / count)
  })`;
}

function useEdgeMatch(
  enabled: boolean,
  videoRef: { current: HTMLVideoElement | null },
  playerRef: { current: HTMLElement | null },
) {
  useEffect(() => {
    const video = videoRef.current;
    const player = playerRef.current;
    if (!enabled || !video || !player) return;

    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_WIDTH;
    canvas.height = SAMPLE_HEIGHT;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    const hasFrame = () => video.readyState >= 2;

    const match = (source: CanvasImageSource) => {
      context.drawImage(source, 0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT);
      const { data } = context.getImageData(0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT);
      player.style.setProperty("--edge", edgeColour(data));
    };

    const sample = () => {
      if (hasFrame()) match(video);
    };

    const poster = new Image();
    poster.addEventListener("load", () => {
      if (!hasFrame()) match(poster);
    });
    poster.src = video.poster;

    const events = ["loadeddata", "seeked", "timeupdate"] as const;
    events.forEach((name) => video.addEventListener(name, sample));
    sample();

    return () => {
      events.forEach((name) => video.removeEventListener(name, sample));
    };
  }, [enabled]);
}

export default function CaseVideo(
  { autoPlay = false, label, matchEdges = false, video }: CaseVideoProps,
) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<HTMLElement | null>(null);
  useEdgeMatch(matchEdges, videoRef, playerRef);

  useEffect(() => {
    import("media-chrome");
  }, []);

  return (
    <media-controller class={styles.player} ref={playerRef}>
      <video
        ref={videoRef}
        slot="media"
        src={video.src}
        poster={video.poster}
        autoPlay={autoPlay}
        loop={autoPlay}
        muted={autoPlay}
        preload="metadata"
        playsInline
        aria-label={label}
      >
        <track
          kind="captions"
          src={video.captions}
          srclang="en"
          label="English"
        />
      </video>
      <media-play-button slot="centered-chrome" class={styles.bigPlay} />
      <media-control-bar class={styles.bar}>
        <media-play-button />
        <media-time-range />
        <media-time-display showduration />
        <media-captions-button />
        <media-mute-button />
        <media-fullscreen-button />
      </media-control-bar>
    </media-controller>
  );
}
