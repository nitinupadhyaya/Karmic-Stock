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

  const [motionLevel, setMotionLevel] = useState(0);

  const [profileReady, setProfileReady] = useState(false);
  const [consent, setConsent] = useState<boolean | null>(null);

  const [goal, setGoal] = useState<RegulationGoal | null>(null);
  const [suggestion, setSuggestion] = useState('');

  /* ---------------- LOAD MODELS ---------------- */
  useEffect(() => {
    Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
      faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
    ]).then(() => setReady(true));
  }, []);

  /* ---------------- CAMERA ---------------- */
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      if (videoRef.current) videoRef.current.srcObject = stream;
    });
  }, []);

  /* ---------------- UTILS ---------------- */
  const distance = (a: any, b: any) =>
    Math.hypot(a.x - b.x, a.y - b.y);

  /* ---------------- MOTION ---------------- */
  const detectMotion = async (ctx: CanvasRenderingContext2D) => {
    ctx.drawImage(videoRef.current!, 0, 0, 320, 240);
    const frame1 = ctx.getImageData(0, 0, 320, 240).data;

    await new Promise(r => setTimeout(r, 250));

    ctx.drawImage(videoRef.current!, 0, 0, 320, 240);
    const frame2 = ctx.getImageData(0, 0, 320, 240).data;

    let diff = 0;
    for (let i = 0; i < frame1.length; i += 30) {
      diff += Math.abs(frame1[i] - frame2[i]);
    }

    setMotionLevel(diff / 1000);
  };

  /* ---------------- LANDMARK ANALYSIS ---------------- */
  const analyzeLandmarks = (landmarks: faceapi.FaceLandmarks68) => {
    /* ---- FACE SCALE ---- */
    const faceTop = landmarks.positions[27]; // nose bridge
    const faceBottom = landmarks.positions[8]; // chin
    const faceHeight = distance(faceTop, faceBottom);

    /* ---- VALENCE (SMILE CURVATURE) ---- */
    const mouthLeft = landmarks.positions[48];
    const mouthRight = landmarks.positions[54];
    const mouthCenter = landmarks.positions[57];

    const smileCurve =
      mouthCenter.y -
      (mouthLeft.y + mouthRight.y) / 2;

    if (smileCurve < -3) setValence('positive');
    else if (smileCurve > 4) setValence('negative');
    else setValence('neutral');

    /* ---- ACTIVATION (EYES + MOTION) ---- */
    const eyeTop = landmarks.positions[37];
    const eyeBottom = landmarks.positions[41];
    const eyeOpen = distance(eyeTop, eyeBottom);

    const activationScore =
      eyeOpen * 0.6 + motionLevel * 0.4;

    if (activationScore < 5) setActivation('low');
    else if (activationScore > 9) setActivation('high');
    else setActivation('moderate');

    /* ---- TENSION (BROW / EYE NORMALIZED) ---- */
    const brow = landmarks.positions[21];
    const eye = landmarks.positions[39];
    const browEyeRatio =
      distance(brow, eye) / faceHeight;

    if (browEyeRatio < 0.075) setTension('tense');
    else if (browEyeRatio > 0.11) setTension('relaxed');
    else setTension('moderate');
  };

  /* ---------------- ANALYZE ---------------- */
  const analyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setScanning(true);
    setConsent(null);
    setProfileReady(false);
    setSuggestion('');

    const ctx = canvasRef.current.getContext('2d')!;
    await detectMotion(ctx);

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

  /* ---------------- WARDROBE ---------------- */
  const generateSuggestion = () => {
    const map: Record<RegulationGoal, string> = {
      ground:
        'Choose low-contrast outfits, heavier fabrics, and earthy or cool tones.\nExamples: forest green, charcoal, slate blue.',
      energize:
        'Add contrast and warmth with structure.\nExamples: rust, coral accents, warm navy.',
      feel_safe:
        'Signal containment with darker bases and soft textures.\nExamples: deep teal, burgundy, soft black.',
      open:
        'Use lighter tones near the face and breathable fabrics.\nExamples: cream, sage, muted rose.',
      focused:
        'Support clarity with clean lines and mid-contrast palettes.\nExamples: monochrome blues, grey with one accent.',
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
          A gentle mirror of posture, movement, and facial geometry.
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
            {scanning ? 'Reading cues…' : 'Reflect My State'}
          </button>
        )}

        {profileReady && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4">
            <p className="font-medium">
              Possible snapshot based on visual cues:
            </p>

            <div className="text-sm space-y-1">
              <p>Activation: <b>{activation}</b></p>
              <p>Valence: <b>{valence}</b></p>
              <p>Tension: <b>{tension}</b></p>
            </div>

            <p className="text-xs text-slate-400">
              Based on movement and facial geometry — not emotion detection.
            </p>

            <p className="text-slate-500 text-sm">
              Does this feel roughly accurate?
            </p>

            <div className="flex justify-center gap-4">
              <button onClick={() => setConsent(true)} className="px-4 py-2 bg-green-500 text-white rounded">
                Yes
              </button>
              <button onClick={() => setConsent(false)} className="px-4 py-2 bg-slate-300 rounded">
                Not quite
              </button>
            </div>
          </motion.div>
        )}

        {consent === true && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4">
            <p>What would you like to support right now?</p>

            <div className="flex flex-wrap justify-center gap-3">
              {(['ground','energize','feel_safe','open','focused'] as RegulationGoal[]).map(g => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`px-4 py-2 rounded border ${
                    goal === g ? 'bg-rose-500 text-white' : ''
                  }`}
                >
                  {g.replace('_',' ')}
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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-white p-6 rounded-xl shadow text-center whitespace-pre-line">
            <p className="font-semibold">Wardrobe Insight</p>
            <p className="mt-2 text-slate-700">{suggestion}</p>
          </motion.div>
        )}

      </div>
    </div>
  );
}
