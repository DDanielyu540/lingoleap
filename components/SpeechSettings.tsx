import { Info, Volume2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSpeech } from "@/hooks/useSpeech";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

const RATES = [
  { value: 0.7, label: "慢速 0.7×" },
  { value: 0.85, label: "适中 0.85×" },
  { value: 1, label: "常速 1.0×" },
];

export function SpeechSettings({ className }: { className?: string }) {
  const { state, updateSettings } = useProgress();
  const { supported, voices } = useSpeech();

  if (!supported) {
    return (
      <div
        className={cn(
          "flex items-start gap-2.5 rounded-lg border border-border bg-secondary px-3.5 py-3 text-sm text-muted-foreground",
          className,
        )}
      >
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>当前浏览器不支持语音朗读，你仍可对照原文完成练习。建议使用 Chrome 或 Edge 获得完整体验。</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border border-border bg-background px-3.5 py-3",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-sm">
        <Volume2 className="size-4 text-primary" />
        <span className="font-medium">朗读语音</span>
        <Select
          value={state.settings.ttsVoice ?? "auto"}
          onValueChange={(v) => updateSettings({ ttsVoice: v === "auto" ? null : v })}
        >
          <SelectTrigger className="h-8 w-44 text-xs md:w-56" aria-label="选择朗读语音">
            <SelectValue placeholder="自动选择" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">自动选择</SelectItem>
            {voices.map((v) => (
              <SelectItem key={v.voiceURI} value={v.voiceURI}>
                {v.name}（{v.lang}）
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2 text-sm" role="group" aria-label="朗读语速">
        <span className="font-medium">语速</span>
        <div className="flex gap-1 rounded-lg bg-secondary p-1">
          {RATES.map((r) => {
            const active = Math.abs(state.settings.ttsRate - r.value) < 0.02;
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => updateSettings({ ttsRate: r.value })}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
