import { AlertCircle } from "lucide-react";

export default function ErrorMessage({ message = "Something went wrong" }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3.5 text-sm text-red-300">
      <AlertCircle size={18} className="shrink-0 text-red-400" />
      <span>{message}</span>
    </div>
  );
}
