"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { useFormContext } from "react-hook-form";

import { FormFieldError } from "@/components/form";

interface ImagePickerProps {
  field: string;
  currentImage?: string;
}

export const ImagePicker = ({ field, currentImage }: ImagePickerProps) => {
  const {
    watch,
    setValue,
    formState: { isSubmitted },
  } = useFormContext();

  const inputRef = useRef<HTMLInputElement>(null);
  const file = watch(field) as File | null;

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const shown = preview ?? currentImage ?? null;

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const setFile = (next: File | null) =>
    setValue(field, next, { shouldDirty: true, shouldValidate: isSubmitted });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFile(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-white/20 bg-white/5 text-slate-400 transition hover:border-cyan-300/50 hover:text-cyan-300"
          aria-label="Choose image"
        >
          {shown ? (
            <Image src={shown} alt="Preview" fill className="object-cover" />
          ) : (
            <ImagePlus className="h-5 w-5" />
          )}
        </button>

        <span className="text-xs text-slate-400">
          {file ? file.name : currentImage ? "Click to replace image" : "Click to choose an image"}
        </span>

        {file && (
          <button
            type="button"
            onClick={() => setFile(null)}
            className="ml-auto flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Remove image"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.avif"
        className="hidden"
        onChange={handleChange}
      />

      <FormFieldError name={field} className="text-xs text-red-400" />
    </div>
  );
};
