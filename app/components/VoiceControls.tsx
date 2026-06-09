type VoiceControlsProps = {
  isListening: boolean;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
};

export function VoiceControls({
  isListening,
  isSupported,
  onStart,
  onStop,
}: VoiceControlsProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={isListening ? onStop : onStart}
        disabled={!isSupported}
        className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isListening ? "Stop listening" : "Ask with voice"}
      </button>
    </div>
  );
}