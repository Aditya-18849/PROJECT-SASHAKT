"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Send, Globe, Check, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/shared/GlassCard";
import { LocationPicker } from "@/components/citizen/LocationPicker";
import { ImageUpload } from "@/components/citizen/ImageUpload";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type Language = "en" | "hi" | "hinglish";

const languageConfig: Record<Language, { label: string; placeholder: string; submitText: string }> = {
  en: {
    label: "English",
    placeholder: "Describe the civic issue in detail. For example: There is no water supply in our area for the last 3 days. Tanker has also not come...",
    submitText: "Submit Grievance",
  },
  hi: {
    label: "हिंदी",
    placeholder: "समस्या का विवरण दें। उदाहरण: हमारे इलाके में 3 दिन से पानी नहीं आ रहा है। टैंकर भी नहीं आया...",
    submitText: "शिकायत दर्ज करें",
  },
  hinglish: {
    label: "Hinglish",
    placeholder: "Issue ke baare mein batao. Example: Hamare area mein 3 din se paani nahi aa raha. Tanker bhi nahi aaya...",
    submitText: "Report Karo",
  },
};

const CATEGORIES = [
  "Water Supply",
  "Road Maintenance",
  "Electricity",
  "Sewage",
  "Public Transport",
];

export default function RegisterGrievancePage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("en");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Simulate category auto-detection based on typing
  useEffect(() => {
    if (description.length < 10) {
      setSuggestedCategories([]);
      return;
    }

    const timer = setTimeout(() => {
      const lower = description.toLowerCase();
      const matched: string[] = [];
      if (lower.includes("water") || lower.includes("paani") || lower.includes("पानी") || lower.includes("pipe") || lower.includes("supply"))
        matched.push("Water Supply");
      if (lower.includes("road") || lower.includes("pothole") || lower.includes("sadak") || lower.includes("सड़क") || lower.includes("cave"))
        matched.push("Road Maintenance");
      if (lower.includes("light") || lower.includes("bijli") || lower.includes("बिजली") || lower.includes("electric") || lower.includes("transformer"))
        matched.push("Electricity");
      if (lower.includes("sew") || lower.includes("nali") || lower.includes("नाली") || lower.includes("drain") || lower.includes("garbage") || lower.includes("manhole"))
        matched.push("Sewage");
      if (lower.includes("bus") || lower.includes("transport") || lower.includes("metro") || lower.includes("dtc"))
        matched.push("Public Transport");

      // If no specific keyword matched, show a random suggestion
      if (matched.length === 0 && description.length > 20) {
        matched.push(CATEGORIES[Math.floor(description.length % CATEGORIES.length)]);
      }

      setSuggestedCategories(matched);
      if (matched.length === 1 && !selectedCategory) {
        setSelectedCategory(matched[0]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [description, selectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        router.push("/citizen/complaints");
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center space-y-6"
        >
          {/* Success checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 12 }}
            className="mx-auto w-20 h-20 rounded-full bg-[#00ff88]/10 border-2 border-[#00ff88]/30 flex items-center justify-center"
          >
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            >
              <Check className="w-10 h-10 text-[#00ff88]" />
            </motion.div>
          </motion.div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">
              Grievance Registered
            </h2>
            <p className="text-sm text-gray-400">
              Your complaint has been submitted to the DNA.CORE system.
            </p>
            <p className="text-xs text-gray-600 font-mono">
              Redirecting to My Complaints...
            </p>
          </div>

          {/* Progress bar */}
          <div className="w-48 mx-auto h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#00ff88] rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white mb-1">
          Register Grievance
        </h1>
        <p className="text-sm text-gray-500">
          Report a civic issue. AI will auto-route to the right department.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Language Selector */}
        <GlassCard className="!p-4" delay={0.1}>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-[#00f0ff]" />
            <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">
              Language
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(languageConfig) as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={cn(
                  "py-2.5 px-3 rounded-xl text-sm font-medium transition-all border",
                  language === lang
                    ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30 shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                    : "bg-white/[0.03] text-gray-400 border-white/10 hover:border-white/20 hover:text-white"
                )}
              >
                {languageConfig[lang].label}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Issue Description */}
        <GlassCard className="!p-4" delay={0.15}>
          <div className="space-y-3">
            <label className="text-xs text-gray-400 uppercase tracking-wider font-medium ml-1">
              Issue Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={languageConfig[language].placeholder}
              className="min-h-[140px] bg-black/40 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-[#00f0ff]/50 focus-visible:border-[#00f0ff]/30 resize-none"
              required
            />

            {/* Auto-suggested categories */}
            <AnimatePresence>
              {suggestedCategories.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-3 h-3 text-[#ffaa00]" />
                    <span className="text-[10px] text-[#ffaa00] font-mono uppercase tracking-wider">
                      AI-Detected Categories
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {suggestedCategories.map((cat) => (
                      <motion.button
                        key={cat}
                        type="button"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={() => setSelectedCategory(cat)}
                        className="inline-block"
                      >
                        <Badge
                          variant="outline"
                          className={cn(
                            "cursor-pointer text-xs py-1 px-2.5 transition-all",
                            selectedCategory === cat
                              ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30"
                              : "border-white/15 text-gray-400 hover:text-white hover:border-white/25"
                          )}
                        >
                          {cat}
                        </Badge>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>

        {/* Location Picker */}
        <GlassCard className="!p-4" delay={0.2}>
          <LocationPicker />
        </GlassCard>

        {/* Image Upload */}
        <GlassCard className="!p-4" delay={0.25}>
          <ImageUpload maxImages={3} />
        </GlassCard>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            type="submit"
            disabled={isSubmitting || !description.trim()}
            className={cn(
              "w-full py-6 font-semibold tracking-wide transition-all text-base",
              "bg-[#00f0ff] hover:bg-[#00d4e0] text-black",
              "shadow-[0_0_25px_rgba(0,240,255,0.2)] hover:shadow-[0_0_35px_rgba(0,240,255,0.3)]",
              "disabled:opacity-40 disabled:shadow-none"
            )}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>{languageConfig[language].submitText}</span>
                <Send className="w-4 h-4" />
              </div>
            )}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}
