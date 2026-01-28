// lib/decisionTypes.ts

export type ConstraintPrimitive =
  | 'fear'
  | 'identity'
  | 'attachment'
  | 'uncertainty'
  | 'duty'
  | 'fatigue'
  | 'custom';

export interface Constraint {
  id: string;
  label: string;
  type: ConstraintPrimitive;
  linkedActionIds: string[];
}

export interface DetachmentChoice {
  constraintId: string;
  distance: number; // 0–4
}

export interface ActionNode {
  id: string;
  label: string;
  feasibility: number; // 0–4
  type: 'declared' | 'suggested' | 'accepted';
}