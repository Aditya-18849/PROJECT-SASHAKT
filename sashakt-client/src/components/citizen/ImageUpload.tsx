"use client";

import { useState, useRef } from "react";
import { Camera, X, ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface ImageUploadProps {
  maxImages?: number;
  className?: string;
}

export function ImageUpload({ maxImages = 3, className }: ImageUploadProps) {
  const [images, setImages] = useState<{ id: string; name: string }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addImage = (name: string) => {
    if (images.length >= maxImages) return;
    const id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setImages((prev) => [...prev, { id, name }]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => addImage(file.name));
    // Reset input so same file can be selected again
    e.target.value = "";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    Array.from(files).forEach((file) => addImage(file.name));
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#00f0ff]" />
          <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">
            Attach Evidence
          </span>
        </div>
        <span className="text-xs text-gray-500 font-mono">
          {images.length}/{maxImages}
        </span>
      </div>

      {/* Drop zone */}
      {images.length < maxImages && (
        <motion.div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-3 p-8 rounded-xl cursor-pointer transition-all",
            "border-2 border-dashed bg-black/30 backdrop-blur-sm",
            isDragging
              ? "border-[#00f0ff]/50 bg-[#00f0ff]/5"
              : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
          )}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div
            className={cn(
              "p-3 rounded-full transition-colors",
              isDragging ? "bg-[#00f0ff]/10" : "bg-white/5"
            )}
          >
            <ImagePlus
              className={cn(
                "w-6 h-6 transition-colors",
                isDragging ? "text-[#00f0ff]" : "text-gray-500"
              )}
            />
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400">
              {isDragging ? (
                <span className="text-[#00f0ff]">Drop image here</span>
              ) : (
                <>
                  Drop image here or{" "}
                  <span className="text-[#00f0ff] underline underline-offset-2">
                    click to upload
                  </span>
                </>
              )}
            </p>
            <p className="text-xs text-gray-600 mt-1">PNG, JPG up to 5MB</p>
          </div>
        </motion.div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Thumbnails */}
      <AnimatePresence mode="popLayout">
        {images.map((img) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/10">
              {/* Simulated thumbnail */}
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00f0ff]/10 to-[#00f0ff]/5 border border-[#00f0ff]/20 flex items-center justify-center flex-shrink-0">
                <Camera className="w-5 h-5 text-[#00f0ff]/50" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-300 truncate">{img.name}</p>
                <p className="text-xs text-gray-600 font-mono">Simulated • Ready</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(img.id);
                }}
                className="p-1.5 rounded-full hover:bg-red-500/10 text-gray-500 hover:text-red-400 transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
