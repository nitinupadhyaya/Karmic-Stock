export interface PrescriptionState {
  moduleId: string;

  // metadata
  createdAt?: string;

  // common
  name?: string;
  startDate?: string;
  program?: string;
  // NEW FIELDS ↓
  email?: string | null;
  allowContact?: boolean;

  // Shakti Rhythm
  intention?: string;
  notedAssumption?: string | null;
  ritualComplete?: boolean;
}
