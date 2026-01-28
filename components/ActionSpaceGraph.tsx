'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

import type {
  ActionNode,
  Constraint,
  DetachmentChoice,
} from '@/lib/decisionTypes';


interface Props {
  actions: ActionNode[];
  constraints: Constraint[];
  detachments: DetachmentChoice[];
  mode: 'now' | 'future';
}

const SIZE = 360;
const CENTER = SIZE / 2;
const BASE_RADIUS = 60;

function hashToAngle(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

function polar(angle: number, radius: number) {
  const rad = (angle - 90) * (Math.PI / 180);
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export function ActionSpaceGraph({
actions,
constraints,
detachments,
mode,
}: Props) {
  const [nodes, setNodes] = useState(actions);

  function acceptNode(id: string) {
    setNodes(n =>
      n.map(node =>
        node.id === id
          ? { ...node, type: 'accepted' }
          : node
      )
    );
  }

  function dismissNode(id: string) {
    setNodes(n => n.filter(node => node.id !== id));
  }

  return (
    <svg width={SIZE} height={SIZE} className="rounded-full bg-white/70">
      <circle cx={CENTER} cy={CENTER} r={6} fill="#065f46" />

      {nodes.map(node => {
        const angle = hashToAngle(node.id);
        const baseRadius = BASE_RADIUS + node.feasibility * 35;
        const radius =
          node.type === 'accepted'
            ? baseRadius - 25
            : baseRadius;

        const { x, y } = polar(angle, radius);

        const isSuggested = node.type === 'suggested';

        return (
          <motion.g
            key={node.id}
            animate={{ cx: x, cy: y }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.circle
              cx={x}
              cy={y}
              r={8}
              fill={
                node.type === 'declared'
                  ? '#059669'
                  : node.type === 'accepted'
                  ? '#047857'
                  : '#0ea5e9'
              }
              animate={
                isSuggested
                  ? { opacity: [0.4, 0.9, 0.4] }
                  : { opacity: 0.9 }
              }
              transition={
                isSuggested
                  ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
                  : undefined
              }
              onClick={() =>
                isSuggested && acceptNode(node.id)
              }
            />

            <text
              x={x}
              y={y - 14}
              textAnchor="middle"
              className="text-[10px] fill-slate-600 pointer-events-none"
            >
              {node.label}
            </text>

            {isSuggested && (
              <foreignObject
                x={x - 40}
                y={y + 10}
                width={80}
                height={30}
              >
                <div className="flex justify-between text-[9px] text-slate-500">
                  <button onClick={() => acceptNode(node.id)}>
                    Accept
                  </button>
                  <button onClick={() => dismissNode(node.id)}>
                    Not now
                  </button>
                </div>
              </foreignObject>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}