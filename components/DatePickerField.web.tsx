import React from "react";
import { InputField } from "./InputField";

type PickerMode = "date" | "year";

interface DatePickerFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  pickerMode?: PickerMode;
}

export const DatePickerField = ({
  label,
  value,
  onChangeText,
  placeholder = "Seleccionar fecha",
  error,
  pickerMode = "date",
}: DatePickerFieldProps) => {
  return (
    <InputField
      label={label}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      keyboardType={pickerMode === "year" ? "numeric" : "default"}
      error={error}
    />
  );
};
