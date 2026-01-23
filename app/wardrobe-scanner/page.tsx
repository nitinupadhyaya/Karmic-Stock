'use client';

import { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { motion } from 'framer-motion';

type Activation = 'low' | 'moderate' | 'high';
type Valence = 'negative' | 'neutral' | 'positive';
type Tension = 'relaxed' | 'moderate' | 'tense';

type RegulationGoal =
  | 'ground'
  | 'energize'
  | 'feel_safe'
  | 'open'
  | 'focused';

export default function WardrobeScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [ready, setReady] = useState(false);
  const [scanning, setScanning] = useState(false);

  const [activation, setActivation] = useState<Activation>('moderate');
  const [valence, setValence] = useState<Valence>('neutral');
  const [tension, setTension] = useState<Tension>('moderate');

  const [profileReady, setProfileReady] = useState(false);
  const [consent, setConsent] = useState<boolean | null>(null);

  const [goal, setGoal] = useState<RegulationGoal | null>(null);
  const [suggestion, setSuggestion] = useState('');

  /* ---------------- LOAD MODELS ---------------- */
  useEffect(() => {
    Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
      faceapi.nets.faceExpressionNet.loadFromUri('/models'),
      faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
    ]).then(() => setReady(true));
  }, []);

  /* ---------------- CAMERA ---------------- */
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      if (videoRef.current) videoRef.current.srcObject = stream;
    });
  }, []);

  /* ---------------- LANDMARK MATH ---------------- */

  const distance = (a: any, b: any) =>
    Math.hypot(a.x - b.x, a.y - b.y);

  const analyzeLandmarks = (landmarks: faceapi.FaceLandmarks68) => {
    /* ---- SMILE / VALENCE ---- */
    const mouthLeft = landmarks.positions[48];
    const mouthRight = landmarks.positions[54];
    const mouthCenter = landmarks.positions[57];

    const smileCurve =
      mouthCenter.y -
      (mouthLeft.y + mouthRight.y) / 2;

    if (smileCurve < -2) setValence('positive');
    else if (smileCurve > 2) setValence('negative');
    else setValence('neutral');

    /* ---- EYE OPENNESS / ACTIVATION ---- */
    const leftEyeTop = landmarks.positions[37];
    const leftEyeBottom = landmarks.positions[41];
    const eyeOpen = distance(leftEyeTop, leftEyeBottom);

    if (eyeOpen < 4) setActivation('low');
    else if (eyeOpen > 7) setActivation('high');
    else setActivation('moderate');

    /* ---- BROW TENSION ---- */
    const brow = landmarks.positions[21];
    const eye = landmarks.positions[39];
    const browEyeDist = distance(brow, eye);

    if (browEyeDist < 6) setTension('tense');
    else if (browEyeDist > 10) setTension('relaxed');
    else setTension('moderate');
  };

  /* ---------------- ANALYZE ---------------- */
  const analyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setScanning(true);

    const detection = await faceapi
      .detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceLandmarks();

    if (detection?.landmarks) {
      analyzeLandmarks(detection.landmarks);
      setProfileReady(true);
    }

    setScanning(false);
  };

  /* ---------------- WARDROBE LOGIC ---------------- */
  const generateSuggestion = () => {
    const map: Record<RegulationGoal, string> = {
      ground: `
      Reduce stimulation.
      Choose low-contrast outfits, heavier fabrics, and earthy or cool tones.
      Examples: forest green, charcoal, slate blue.
      `,
      energize: `
      Increase activation gently.
      Add contrast, warm accents, and structured silhouettes.
      Examples: rust, coral, warm navy with a bright layer.
      `,
      feel_safe: `
      Signal containment.
      Prefer darker base layers, softer textures, and coverage near chest/neck.
      Examples: deep teal, burgundy, soft black.
      `,
      open: `
      Encourage approachability.
      Use lighter tones near the face and softer fabrics.
      Examples: cream, sage, muted rose.
      `,
      focused: `
      Support clarity.
      Clean lines, minimal pattern, mid-contrast palettes.
      Examples: monochrome blues, grey with one accent.
      `,
    };

    setSuggestion(map[goal!]);
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 p-12">
      <div className="max-w-3xl mx-auto space-y-10">

        <h1 className="text-4xl font-serif text-center">
          Psychological Wardrobe Mirror
        </h1>

        <p className="text-center text-slate-600">
          This tool reflects *visual cues* — not emotions.
          Nothing is stored.
        </p>

        <div className="relative mx-auto w-fit">
          <video
            ref={videoRef}
            autoPlay
            muted
            className={`rounded-xl ${
              scanning ? 'ring-4 ring-rose-400 animate-pulse' : ''
            }`}
          />
          <canvas ref={canvasRef} width={320} height={240} className="hidden" />
        </div>

        {ready && (
          <button
            onClick={analyze}
            className="mx-auto block px-8 py-3 bg-rose-500 text-white rounded-full"
          >
            {scanning ? 'Reading facial cues…' : 'Reflect My State'}
          </button>
        )}

        {profileReady && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4 text-center"
          >
            <p className="font-medium">
              Possible snapshot based on facial cues:
            </p>

            <div className="text-sm space-y-1">
              <p>Activation: <b>{activation}</b></p>
              <p>Valence: <b>{valence}</b></p>
              <p>Tension: <b>{tension}</b></p>
            </div>

            <p className="text-slate-500 text-sm">
              Does this feel roughly accurate right now?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setConsent(true)}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Yes
              </button>
              <button
                onClick={() => setConsent(false)}
                className="px-4 py-2 bg-slate-300 rounded"
              >
                Not quite
              </button>
            </div>
          </motion.div>
        )}

        {consent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4 text-center"
          >
            <p>What would you like to support right now?</p>

            <div className="flex flex-wrap justify-center gap-3">
              {(
                [
                  'ground',
                  'energize',
                  'feel_safe',
                  'open',
                  'focused',
                ] as RegulationGoal[]
              ).map(g => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`px-4 py-2 rounded border ${
                    goal === g ? 'bg-rose-500 text-white' : ''
                  }`}
                >
                  {g.replace('_', ' ')}
                </button>
              ))}
            </div>

            {goal && (
              <button
                onClick={generateSuggestion}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded"
              >
                Show wardrobe guidance
              </button>
            )}
          </motion.div>
        )}

        {suggestion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-6 rounded-xl shadow text-center whitespace-pre-line"
          >
            <p className="font-semibold">Wardrobe Insight</p>
            <p className="mt-2 text-slate-700">{suggestion}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
