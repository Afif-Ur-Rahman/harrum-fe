"use client";

import { useFormContext } from "react-hook-form";

import { FormFieldError } from "@/components/form";
import { getColorValue } from "@/utils";

import { ImagePicker } from "./image-picker";

import type { ProductFormType } from "../form";

interface ColorOption {
  _id: string;
  color: string;
}

interface ColorMediaPickerProps {
  colors: ColorOption[];
}

export const ColorMediaPicker = ({ colors }: ColorMediaPickerProps) => {
  const {
    watch,
    setValue,
    formState: { isSubmitted },
  } = useFormContext<ProductFormType>();

  const selected = watch("colors");

  const toggle = (option: ColorOption) => {
    const exists = selected.some(item => item.color === option._id);

    setValue(
      "colors",
      exists
        ? selected.filter(item => item.color !== option._id)
        : [...selected, { colorId: option._id, color: option.color, image: null }],
      { shouldDirty: true, shouldValidate: isSubmitted },
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {colors.map(option => {
          const isActive = selected.some(item => item.color === option._id);

          return (
            <button
              key={option._id}
              type="button"
              aria-pressed={isActive}
              onClick={() => toggle(option)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium capitalize transition ${
                isActive
                  ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-100"
                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full border border-white/30"
                style={{ backgroundColor: getColorValue(option.color) }}
              />
              {option.color}
            </button>
          );
        })}
      </div>

      <FormFieldError name="colors" className="text-xs text-red-400" />

      {selected.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {selected.map((item, index) => (
            <div key={item.color} className="rounded-xl border border-white/10 bg-black/20 p-2.5">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-300 capitalize">
                <span
                  className="h-3 w-3 rounded-full border border-white/30"
                  style={{ backgroundColor: getColorValue(item.color) }}
                />
                {item.color}
              </p>

              <ImagePicker field={`colors.${index}.image`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
