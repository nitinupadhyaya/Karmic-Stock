'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import chroma from 'chroma-js';
import { motion } from 'framer-motion';
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';

type Emotion = 'happy' | 'sad' | 'angry' | 'surprised' | 'tired' | 'neutral';
type TrainingMode = 'calibration' | 'collecting' | 'training' | 'trained' | 'predicting';

interface TrainingData {
  landmarks: number[];
  emotion: Emotion;
}

const WardrobeMirror = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<tf.LayersModel | null>(null);
  const prevLandmarksRef = useRef<any[]>([]);
  
  const [mode, setMode] = useState<TrainingMode>('calibration');
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>('happy');
  const [trainingData, setTrainingData] = useState<TrainingData[]>([]);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [prediction, setPrediction] = useState<{ emotion: Emotion; confidence: number } | null>(null);
  const [faceStatus, setFaceStatus] = useState<'none' | 'detected'>('none');
  const [samplesPerEmotion, setSamplesPerEmotion] = useState<Record<Emotion, number>>({
    happy: 0, sad: 0, angry: 0, surprised: 0, tired: 0, neutral: 0
  });

  // Auto-collect when face is stable + button pressed
  const collectCurrentFrame = useCallback(() => {
    if (prevLandmarksRef.current.length === 0 || faceStatus !== 'detected') {
      alert('Please position your face clearly first!');
      return;
    }

    // **LIMIT TO 25 SAMPLES PER EMOTION**
  if (samplesPerEmotion[currentEmotion] >= 25) {
    alert(`✅ ${currentEmotion} is complete! (25/25)\n\nSelect another emotion.`);
    return;
  }

    const landmarks = prevLandmarksRef.current;
    const flatLandmarks = landmarks.slice(0, 468).flatMap(p => [p.x, p.y]);
    
    setTrainingData(prev => [...prev, { landmarks: flatLandmarks, emotion: currentEmotion }]);
    setSamplesPerEmotion(prev => ({
      ...prev,
      [currentEmotion]: prev[currentEmotion] + 1
    }));

    // Visual feedback
  const canvas = canvasRef.current?.getContext('2d');
  if (canvas) {
    canvas.fillStyle = 'rgba(0,255,0,0.4)';
    canvas.fillRect(0, 0, 640, 480);
    setTimeout(() => canvas.clearRect(0, 0, 640, 480), 200);
  }
}, [currentEmotion, faceStatus, samplesPerEmotion]);

// Train model when ready (20+ samples per emotion)
  const startTraining = async () => {
    const readyEmotions = Object.values(samplesPerEmotion).filter(count => count >= 20);
    if (readyEmotions.length < 6) {
      alert('Please collect 20+ samples for ALL 6 emotions first!');
      return;
    }

    setMode('training');
    setTrainingProgress(0);

    const emotions = ['happy', 'sad', 'angry', 'surprised', 'tired', 'neutral'] as Emotion[];
    
    const xs = tf.tensor2d(trainingData.map(d => d.landmarks));
    const ys = tf.tensor2d(trainingData.map(d => {
      const oneHot = new Array(6).fill(0);
      oneHot[emotions.indexOf(d.emotion as Emotion)] = 1;
      return oneHot;
    }));

    const model = tf.sequential({
      layers: [
        tf.layers.dense({ units: 128, activation: 'relu', inputShape: [936] }),
        tf.layers.dropout({ rate: 0.3 }),
        tf.layers.dense({ units: 64, activation: 'relu' }),
        tf.layers.dense({ units: 6, activation: 'softmax' })
      ]
    });

    model.compile({ optimizer: 'adam', loss: 'categoricalCrossentropy', metrics: ['accuracy'] });
    
    await model.fit(xs, ys, {
      epochs: 30,
      batchSize: 12,
      validationSplit: 0.2,
      callbacks: {
        onEpochEnd: (epoch) => setTrainingProgress((epoch + 1) / 30 * 100)
      }
    });

    modelRef.current = model;
    setMode('predicting');
    xs.dispose();
    ys.dispose();
  };

  const predictEmotion = (landmarks: any[]) => {
    if (!modelRef.current) return;

    const flatLandmarks = landmarks.slice(0, 468).flatMap(p => [p.x, p.y]);
    const input = tf.tensor2d([flatLandmarks]);
    const prediction = modelRef.current.predict(input) as tf.Tensor;
    const probs = prediction.dataSync() as Float32Array;
    
    const emotions = ['happy', 'sad', 'angry', 'surprised', 'tired', 'neutral'] as Emotion[];
    const emotionIndex = probs.indexOf(Math.max(...probs));
    setPrediction({ 
      emotion: emotions[emotionIndex], 
      confidence: Math.max(...probs) 
    });
    
    input.dispose();
    (prediction as tf.Tensor).dispose();
  };

  const onResults = (results: any) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !videoRef.current) return;

    ctx.clearRect(0, 0, 640, 480);
    ctx.drawImage(videoRef.current, 0, 0, 640, 480);

    if (!results.multiFaceLandmarks?.length) {
      setFaceStatus('none');
      return;
    }

    const landmarks = results.multiFaceLandmarks[0];
    prevLandmarksRef.current = landmarks;
    setFaceStatus('detected');

    // Draw clear facial contours
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.8)';
    ctx.lineWidth = 3;
    const faceConnections = [
      [33,7], [163,144], [133,155], [153,154], // Eyes
      [61,291], [78,308], [13,14],              // Mouth
      [70,63], [105,67], [336,296]              // Brows
    ];
    
    faceConnections.forEach(([a,b]) => {
      ctx.beginPath();
      ctx.moveTo(landmarks[a].x * 640, landmarks[a].y * 480);
      ctx.lineTo(landmarks[b].x * 640, landmarks[b].y * 480);
      ctx.stroke();
    });

    // Real-time prediction when trained
    if (mode === 'predicting') {
      predictEmotion(landmarks);
    }
  };

  // FaceMesh setup
  useEffect(() => {
    let faceMesh: any, camera: any;
    const init = async () => {
      const { FaceMesh } = await import('@mediapipe/face_mesh');
      const { Camera } = await import('@mediapipe/camera_utils');
      
      faceMesh = new FaceMesh({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      });
      faceMesh.setOptions({ maxNumFaces: 1, refineLandmarks: true, minDetectionConfidence: 0.5 });
      faceMesh.onResults(onResults);

      camera = new Camera(videoRef.current!, {
        onFrame: async () => faceMesh.send({ image: videoRef.current! }),
        width: 640,
        height: 480,
      });
      camera.start();
    };
    init();
    return () => { camera?.stop(); faceMesh?.close?.(); };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 text-white">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-5xl font-serif bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
            Train Your Emotion AI
          </h1>
          <p className="text-slate-400 mt-2">Step-by-step: Record YOUR face → Train → Perfect predictions</p>
        </header>

        {/* NEW: DATA STORAGE INFO */}
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 p-6 rounded-2xl backdrop-blur-xl"
    >
      <h3 className="text-xl font-mono mb-3 flex items-center gap-2">
        💾 Where Your Training Data Lives
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <div className="font-mono text-emerald-400 mb-1">📊 In-Memory Landmark Vectors</div>
          <p className="text-slate-300">468 facial points × 2 coordinates = <strong>936 numbers</strong> per sample</p>
          <p className="text-slate-400 mt-1">No images saved to disk - just <strong>math coordinates</strong></p>
        </div>
        <div>
          <div className="font-mono text-cyan-400 mb-1">🎯 Total Storage</div>
          <p className="text-slate-300"><strong>{trainingData.length}</strong> samples × 936 numbers = <strong>{Math.round(trainingData.length * 936 / 1000)}KB</strong></p>
          <p className="text-slate-400">Lives in browser RAM during session</p>
        </div>
      </div>
    </motion.div>


        {/* STEP-BY-STEP INSTRUCTIONS */}
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className={`p-4 rounded-xl transition-all ${
              mode === 'calibration' ? 'bg-emerald-500/30 ring-2 ring-emerald-500/50' : 'bg-white/10'
            }`}>
              <div className="text-3xl mb-2">📹</div>
              <h3 className="font-mono text-lg mb-1">1. Face Detection</h3>
              <p className={faceStatus === 'detected' ? 'text-emerald-400 font-mono' : 'text-slate-400'}>
                {faceStatus === 'detected' ? '✅ Face locked!' : 'Position face in circle'}
              </p>
            </div>

            <div className={`p-4 rounded-xl transition-all ${
              mode === 'collecting' ? 'bg-cyan-500/30 ring-2 ring-cyan-500/50' : 'bg-white/10'
            }`}>
              <div className="text-3xl mb-2">🎭</div>
              <h3 className="font-mono text-lg mb-1">2. Record Emotions</h3>
              <div className="space-y-1 text-sm">
                {(['happy', 'sad', 'angry', 'surprised', 'tired', 'neutral'] as Emotion[]).map(emo => (
                  <div key={emo} className="flex justify-between px-2">
                    <span>{emo}</span>
                    <span className="font-mono font-bold text-cyan-400">
                      {samplesPerEmotion[emo]}/25
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-4 rounded-xl transition-all ${
              mode === 'training' ? 'bg-purple-500/30 ring-2 ring-purple-500/50' : 
              (trainingData.length >= 120 ? 'bg-emerald-500/20' : 'bg-white/10')
            }`}>
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="font-mono text-lg mb-1">3. Train Model</h3>
              <p className={trainingData.length >= 120 ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                {trainingData.length >= 120 ? '✅ READY!' : `${trainingData.length}/120 samples`}
              </p>
            </div>
          </div>
        </div>

        {/* VIDEO FEED */}
        <div className="relative mx-auto w-[640px] h-[480px] rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/20">
          <video ref={videoRef} autoPlay muted playsInline className="absolute inset-0" />
          <canvas ref={canvasRef} width={640} height={480} className="absolute inset-0" />
          
          {/* TRAINING OVERLAY */}
          {mode === 'collecting' && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8">
              <div className="w-32 h-32 border-4 border-dashed border-cyan-400 rounded-full mb-6 animate-pulse" />
              <div className="text-4xl font-serif capitalize text-cyan-300 mb-4">{currentEmotion}</div>
              <p className="text-xl font-mono text-white mb-6">Hold this expression → Click "Record Sample"</p>
              <div className="text-2xl font-mono font-bold text-emerald-400 mb-4">
                {samplesPerEmotion[currentEmotion]}/25 recorded
              </div>
            </div>
          )}
        </div>

        {/* HUGE CLEAR CONTROLS */}
        <div className="max-w-4xl mx-auto space-y-6">
          {/* EMOTION SELECTION */}
          {mode === 'collecting' && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {(['happy', 'sad', 'angry', 'surprised', 'tired', 'neutral'] as Emotion[]).map(emotion => (
                <motion.button
                  key={emotion}
                  onClick={() => setCurrentEmotion(emotion)}
                  className={`px-6 py-4 rounded-2xl font-mono font-semibold text-lg transition-all shadow-lg ${
                    currentEmotion === emotion
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white ring-4 ring-cyan-500/50 scale-105'
                      : 'bg-white/10 hover:bg-white/20 hover:scale-105 hover:ring-2 ring-white/20'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                </motion.button>
              ))}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {mode === 'calibration' && faceStatus === 'detected' && (
              <motion.button
                onClick={() => setMode('collecting')}
                className="px-12 py-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-2xl font-mono font-bold text-xl shadow-2xl text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🎬 START RECORDING EMOTIONS
              </motion.button>
            )}

            {mode === 'collecting' && (
              <motion.button
                onClick={collectCurrentFrame}
                disabled={faceStatus !== 'detected'}
                className="px-16 py-6 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 rounded-2xl font-mono font-bold text-2xl shadow-2xl text-white disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📸 RECORD SAMPLE
              </motion.button>
            )}

            {mode === 'collecting' && trainingData.length >= 120 && (
              <motion.button
                onClick={startTraining}
                className="px-12 py-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-2xl font-mono font-bold text-xl shadow-2xl text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🚀 TRAIN MY AI (90 seconds)
              </motion.button>
            )}

            {mode === 'training' && (
              <div className="text-center p-12">
                <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
                <div className="text-4xl font-mono font-bold text-purple-400 mb-4">
                  {Math.round(trainingProgress)}%
                </div>
                <p className="text-xl font-mono text-slate-300">Training your personal model...</p>
              </div>
            )}

            {mode === 'predicting' && prediction && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center p-12 bg-white/10 backdrop-blur-xl rounded-2xl border-2 border-white/20"
              >
                <div className="text-6xl font-serif capitalize mb-6">{prediction.emotion}</div>
                <div className="text-5xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  {Math.round(prediction.confidence * 100)}% confidence
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WardrobeMirror;
