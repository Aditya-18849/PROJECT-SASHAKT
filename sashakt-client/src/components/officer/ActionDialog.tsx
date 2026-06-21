"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Upload,
  RotateCcw,
  Loader2,
  FileUp,
  ImageIcon,
} from "lucide-react";

type ActionMode = "progress" | "upload" | "reroute";

interface ActionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: ActionMode;
  complaintId: string;
}

const STATUS_OPTIONS = [
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
];

const DEPARTMENT_OPTIONS = [
  { value: "DJB", label: "Delhi Jal Board (DJB)" },
  { value: "MCD", label: "Municipal Corporation of Delhi (MCD)" },
  { value: "PWD", label: "Public Works Department (PWD)" },
  { value: "BSES", label: "BSES Yamuna Power Ltd (BSES)" },
  { value: "DTC", label: "Delhi Transport Corporation (DTC)" },
  { value: "DELHI_POLICE", label: "Delhi Police" },
];

const MODE_CONFIG = {
  progress: {
    title: "Update Status",
    description: "Update the progress status for this task and add notes.",
    icon: CheckCircle2,
    accent: "text-[#00ff88]",
    accentBg: "bg-[#00ff88]/10 border-[#00ff88]/20",
    buttonBg:
      "bg-[#00ff88]/20 hover:bg-[#00ff88]/30 text-[#00ff88] border border-[#00ff88]/30",
  },
  upload: {
    title: "Upload Verification",
    description: "Upload photographic evidence of task completion.",
    icon: Upload,
    accent: "text-[#00f0ff]",
    accentBg: "bg-[#00f0ff]/10 border-[#00f0ff]/20",
    buttonBg:
      "bg-[#00f0ff]/20 hover:bg-[#00f0ff]/30 text-[#00f0ff] border border-[#00f0ff]/30",
  },
  reroute: {
    title: "Request Re-routing",
    description:
      "Request this task to be re-routed to a different department.",
    icon: RotateCcw,
    accent: "text-[#ffaa00]",
    accentBg: "bg-[#ffaa00]/10 border-[#ffaa00]/20",
    buttonBg:
      "bg-[#ffaa00]/20 hover:bg-[#ffaa00]/30 text-[#ffaa00] border border-[#ffaa00]/30",
  },
};

export function ActionDialog({
  open,
  onOpenChange,
  mode,
  complaintId,
}: ActionDialogProps) {
  const [status, setStatus] = useState("");
  const [department, setDepartment] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");

  const config = MODE_CONFIG[mode];
  const Icon = config.icon;

  const resetForm = () => {
    setStatus("");
    setDepartment("");
    setNotes("");
    setIsSubmitting(false);
    setIsSuccess(false);
    setFileName("");
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) resetForm();
    onOpenChange(newOpen);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        handleOpenChange(false);
      }, 1500);
    }, 1200);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const isFormValid = () => {
    if (mode === "progress") return status !== "";
    if (mode === "upload") return fileName !== "";
    if (mode === "reroute") return department !== "";
    return false;
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg !rounded-2xl !bg-[#0a0a0a]/95 !border-white/10 backdrop-blur-xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-xl border",
                config.accentBg
              )}
            >
              <Icon className={cn("w-5 h-5", config.accent)} />
            </div>
            <div>
              <DialogTitle className="text-white text-lg">
                {config.title}
              </DialogTitle>
              <DialogDescription className="text-white/50 text-xs mt-1">
                {config.description}
              </DialogDescription>
            </div>
          </div>
          <div className="mt-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 inline-flex items-center gap-2 w-fit">
            <span className="text-white/40 text-xs font-mono">Task</span>
            <span className="text-[#00f0ff] text-xs font-mono font-bold">
              {complaintId}
            </span>
          </div>
        </DialogHeader>

        {/* Success State */}
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <div className="w-16 h-16 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/30 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#00ff88]" />
            </div>
            <p className="text-[#00ff88] font-medium text-sm">
              Action completed successfully
            </p>
            <p className="text-white/40 text-xs">
              This dialog will close automatically.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4 py-2">
              {/* Progress Mode */}
              {mode === "progress" && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                      Status Update
                    </label>
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger className="w-full bg-white/5 border-white/10 text-white h-10 rounded-xl">
                        <SelectValue placeholder="Select new status..." />
                      </SelectTrigger>
                      <SelectContent className="bg-[#111] border-white/10">
                        {STATUS_OPTIONS.map((opt) => (
                          <SelectItem
                            key={opt.value}
                            value={opt.value}
                            className="text-white/80"
                          >
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                      Notes
                    </label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add progress notes or details..."
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 min-h-24 rounded-xl resize-none"
                    />
                  </div>
                </>
              )}

              {/* Upload Mode */}
              {mode === "upload" && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                    Evidence Upload
                  </label>
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={cn(
                      "relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
                      dragActive
                        ? "border-[#00f0ff]/50 bg-[#00f0ff]/5"
                        : fileName
                        ? "border-[#00ff88]/30 bg-[#00ff88]/5"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    )}
                  >
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleFileInput}
                    />
                    <div className="flex flex-col items-center gap-3">
                      {fileName ? (
                        <>
                          <ImageIcon className="w-8 h-8 text-[#00ff88]" />
                          <p className="text-sm text-[#00ff88] font-medium">
                            {fileName}
                          </p>
                          <p className="text-xs text-white/40">
                            Click or drag to replace
                          </p>
                        </>
                      ) : (
                        <>
                          <FileUp className="w-8 h-8 text-white/30" />
                          <p className="text-sm text-white/60">
                            Drop verification photo here
                          </p>
                          <p className="text-xs text-white/30">
                            or click to browse • JPG, PNG, MP4
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Reroute Mode */}
              {mode === "reroute" && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                      Target Department
                    </label>
                    <Select value={department} onValueChange={setDepartment}>
                      <SelectTrigger className="w-full bg-white/5 border-white/10 text-white h-10 rounded-xl">
                        <SelectValue placeholder="Select department..." />
                      </SelectTrigger>
                      <SelectContent className="bg-[#111] border-white/10">
                        {DEPARTMENT_OPTIONS.map((opt) => (
                          <SelectItem
                            key={opt.value}
                            value={opt.value}
                            className="text-white/80"
                          >
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                      Reason for Re-routing
                    </label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Explain why this task should be re-routed..."
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 min-h-24 rounded-xl resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button
                variant="ghost"
                onClick={() => handleOpenChange(false)}
                className="text-white/50 hover:text-white hover:bg-white/5"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!isFormValid() || isSubmitting}
                className={cn(
                  "transition-all",
                  config.buttonBg,
                  "disabled:opacity-30 disabled:cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Icon className="w-4 h-4 mr-1.5" />
                    {mode === "progress" && "Update Status"}
                    {mode === "upload" && "Upload Evidence"}
                    {mode === "reroute" && "Submit Request"}
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
