"use client";

import { Controller, type Control, type FieldPath } from "react-hook-form";
import { RichText } from "@/components/resume/editor/fields";
import type { FormValues } from "../types";

interface RichTextFormFieldProps {
  control: Control<FormValues>;
  name: FieldPath<FormValues>;
  placeholder?: string;
  minHeight?: string;
  multiline?: boolean;
}

export function RichTextFormField({
  control,
  name,
  placeholder,
  minHeight = "min-h-10",
  multiline = false,
}: RichTextFormFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="rounded-md border bg-background focus-within:ring-1 focus-within:ring-ring">
          <RichText
            value={typeof field.value === "string" ? field.value : ""}
            onCommit={field.onChange}
            placeholder={placeholder}
            ariaLabel={placeholder}
            showBullets={multiline}
            showEnhance={false}
            className={`${minHeight} px-3 py-2 text-sm`}
          />
        </div>
      )}
    />
  );
}
