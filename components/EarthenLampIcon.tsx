// components/icons/EarthenLamp.tsx
export function EarthenLamp({ className = '' }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Bowl */}
      <div className="w-6 h-3 rounded-b-full bg-amber-600 shadow-[0_2px_6px_rgba(0,0,0,0.25)]" />

      {/* Rim highlight */}
      <div className="absolute bottom-[6px] w-5 h-1 rounded-full bg-amber-300/70 blur-[1px]" />

      {/* Flame */}
      <div className="absolute -top-3 flex flex-col items-center">
        <div className="w-2 h-3 bg-gradient-to-t from-amber-500 via-orange-400 to-amber-100 rounded-full animate-[pulse_1.6s_ease-in-out_infinite]" />
        <div className="w-1.5 h-2 mt-[-4px] bg-amber-200/80 rounded-full blur-[1px]" />
      </div>
    </div>
  );
}
