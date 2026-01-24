'use client';

import { useEffect, useRef, useState } from 'react';
import chroma from 'chroma-js';
import { motion } from 'framer-motion';

const drawConnectors = (
  ctx: CanvasRenderingContext2D,
  landmarks: any[],
  connections: number[][],
  color = 'rgba(255,255,255,0.6)'
) => {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  connections.forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(landmarks[a].x * 640, landmarks[a].y * 480);
    ctx.lineTo(landmarks[b].x * 640, landmarks[b].y * 480);
    ctx.stroke();
  });
};



const EYE = [
  [33, 133], [159, 145], [133, 153], [153, 144],
];

const MOUTH = [
  [61, 291], [78, 308], [13, 14],
];

const NOSE = [
  [1, 2], [2, 98], [98, 327],
];


/* ---------- TYPES ---------- */

type Mode = 'face' | 'garment' | 'result';

type LiveCueFlags = {
  face: boolean;
  eyesOpen: boolean;
  smile: boolean;
  stillness: boolean;
};

type LiveCues = {
  eyes: string;
  mouth: string;
  stillness: string;
};

/* ---------- COMPONENT ---------- */

export default function WardrobeMirror() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<Mode>('face');
  const [consent, setConsent] = useState<boolean | null>(null);

  const [live, setLive] = useState<LiveCueFlags>({
    face: false,
    eyesOpen: false,
    smile: false,
    stillness: false,
  });

  const [liveCues, setLiveCues] = useState<LiveCues>({
    eyes: '—',
    mouth: '—',
    stillness: '—',
  });

  const [garmentColor, setGarmentColor] = useState<string | null>(null);
  const [palette, setPalette] = useState<string[]>([]);

  /* ---------- FACE MESH RESULTS ---------- */

  function drawHeat(
  x: number,
  y: number,
  intensity: number,        // 0 → 1
  color: string             // e.g. "255,120,120"
) {
  const canvas = document.querySelector('canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const radius = 40 + intensity * 30;

  const gradient = ctx.createRadialGradient(
    x, y, 0,
    x, y, radius
  );

  gradient.addColorStop(0, `rgba(${color}, ${0.35 * intensity})`);
  gradient.addColorStop(0.5, `rgba(${color}, ${0.15 * intensity})`);
  gradient.addColorStop(1, `rgba(${color}, 0)`);

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}


  const onResults = (results: any) => {
  if (!results.multiFaceLandmarks?.length) {
    setLive({
      face: false,
      eyesOpen: false,
      smile: false,
      stillness: false,
    });
    return;
  }

  const canvas = canvasRef.current;
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 640, 480);

  const landmarks = results.multiFaceLandmarks[0];

  /* ---------- DRAW CONTOURS ---------- */
  drawConnectors(ctx, landmarks, EYE);
  drawConnectors(ctx, landmarks, MOUTH);
  drawConnectors(ctx, landmarks, NOSE);

  /* ---------- FEATURE CALCS ---------- */
  const leftEyeOpen = Math.abs(landmarks[159].y - landmarks[145].y);
  const mouthLift = landmarks[13].y - landmarks[14].y;

  const eyesOpen = leftEyeOpen > 0.015;
  const smiling = mouthLift < -0.005;

  const eyeIntensity = Math.min(leftEyeOpen * 80, 1);
  const mouthIntensity = Math.min(Math.abs(mouthLift) * 120, 1);

  /* ---------- HEAT MAP (SOFT) ---------- */
  drawHeat(
    landmarks[159].x * 640,
    landmarks[159].y * 480,
    eyeIntensity,
    '0,180,255'
  );

  drawHeat(
    landmarks[13].x * 640,
    landmarks[13].y * 480,
    mouthIntensity,
    '255,120,120'
  );

  /* ---------- LIVE STATE ---------- */
  setLive({
    face: true,
    eyesOpen,
    smile: smiling,
    stillness: true, // placeholder (motion delta next)
  });

  setLiveCues({
    eyes: eyesOpen ? 'eyes open' : 'eyes relaxed',
    mouth: smiling ? 'corners lifted' : 'neutral mouth',
    stillness: 'steady',
  });
};

  
  /* ---------- FACE MESH SETUP ---------- */

  useEffect(() => {
    let faceMesh: any;
    let camera: any;

    const init = async () => {
      const { FaceMesh } = await import('@mediapipe/face_mesh');
      const { Camera } = await import('@mediapipe/camera_utils');

      if (!videoRef.current) return;

      faceMesh = new FaceMesh({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      });

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6,
      });

      faceMesh.onResults(onResults);

      camera = new Camera(videoRef.current, {
        onFrame: async () => {
          await faceMesh.send({ image: videoRef.current! });
        },
        width: 640,
        height: 480,
      });

      camera.start();
    };

    init();

    return () => {
      camera?.stop();
      faceMesh?.close?.();
    };
  }, []);

  /* ---------- GARMENT COLOR ---------- */

  const captureGarmentColor = () => {
    if (!canvasRef.current || !videoRef.current) return;

    const ctx = canvasRef.current.getContext('2d')!;
    ctx.drawImage(videoRef.current, 0, 0, 640, 480);

    const region = ctx.getImageData(220, 200, 200, 200);
    const pixels = region.data;

    let r = 0, g = 0, b = 0;
    const count = pixels.length / 4;

    for (let i = 0; i < pixels.length; i += 4) {
      r += pixels[i];
      g += pixels[i + 1];
      b += pixels[i + 2];
    }

    const avg: [number, number, number] = [
      Math.round(r / count),
      Math.round(g / count),
      Math.round(b / count),
    ];

    const base = chroma(avg);
    const hex = base.hex();

    setGarmentColor(hex);
    setPalette([
      base.brighten(1).hex(),
      base.darken(1).hex(),
      base.set('hsl.h', '+30').hex(),
      base.set('hsl.h', '-30').hex(),
    ]);

    setMode('result');
  };

  /* ---------- UI ---------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8 text-center">

        <h1 className="text-4xl font-serif">
          Psychological Wardrobe Mirror
        </h1>

        <p className="text-slate-600">
          This mirror reflects visual cues, not emotions.
          Nothing is stored.
        </p>

        <div className="relative mx-auto w-[640px] h-[480px] rounded-xl overflow-hidden">
          <video ref={videoRef} autoPlay muted className="absolute inset-0" />
          <canvas ref={canvasRef} width={640} height={480} className="absolute inset-0" />

          {mode === 'garment' && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[200px] h-[200px] border-2 border-dashed border-white" />
            </div>
          )}
        </div>

        {mode === 'face' && (
          <div className="flex justify-center gap-6 text-sm">
            <Cue label="Face detected" on={live.face} />
            <Cue label="Eyes open" on={live.eyesOpen} />
            <Cue label="Smile cues" on={live.smile} />
          </div>
        )}

        {mode === 'face' && live.face && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="mt-4">
              I’m seeing posture, eye openness, and expression cues.
              Does that feel okay to explore further?
            </p>
            <div className="flex justify-center gap-4 mt-3">
              <button
                onClick={() => {
                  setConsent(true);
                  setMode('garment');
                }}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Yes
              </button>
              <button
                onClick={() => setConsent(false)}
                className="px-4 py-2 bg-slate-300 rounded"
              >
                Not now
              </button>
            </div>
          </motion.div>
        )}

        {mode === 'garment' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="mb-2">
              Hold a shirt or fabric inside the box.
            </p>
            <button
              onClick={captureGarmentColor}
              className="px-6 py-3 bg-rose-500 text-white rounded-full"
            >
              Capture color
            </button>
          </motion.div>
        )}

        {mode === 'result' && garmentColor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-6 rounded-xl shadow space-y-4"
          >
            <p className="font-semibold">Detected garment tone</p>

            <div
              className="mx-auto w-16 h-16 rounded-full"
              style={{ background: garmentColor }}
            />

            <p className="text-sm text-slate-600">
              Harmonizing palette
            </p>

            <div className="flex justify-center gap-3">
              {palette.map(c => (
                <div
                  key={c}
                  className="w-10 h-10 rounded-full"
                  style={{ background: c }}
                />
              ))}
            </div>

            <p className="text-slate-600 text-sm">
              Softer tones ground. Contrast energizes.
              You’re free to choose what feels right.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ---------- SMALL UI ---------- */

function Cue({ label, on }: { label: string; on: boolean }) {
  return (
    <div
      className={`px-3 py-1 rounded-full text-white ${
        on ? 'bg-green-500' : 'bg-slate-400'
      }`}
    >
      {label}
    </div>
  );
}
