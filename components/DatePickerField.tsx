import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import React, { useMemo, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";

type PickerMode = "date" | "year";

interface DatePickerFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  pickerMode?: PickerMode;
  minimumDate?: Date;
  maximumDate?: Date;
}

const formatDate = (date: Date, pickerMode: PickerMode) => {
  if (pickerMode === "year") {
    return `${date.getFullYear()}`;
  }

  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const parseDate = (value: string, pickerMode: PickerMode) => {
  if (!value) {
    return new Date();
  }

  if (pickerMode === "year") {
    const year = Number(value);
    if (!Number.isNaN(year) && year > 0) {
      return new Date(year, 0, 1);
    }
    return new Date();
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
};

export const DatePickerField = ({
  label,
  value,
  onChangeText,
  placeholder = "Seleccionar fecha",
  error,
  pickerMode = "date",
  minimumDate,
  maximumDate,
}: DatePickerFieldProps) => {
  const [showPicker, setShowPicker] = useState(false);

  const selectedDate = useMemo(
    () => parseDate(value, pickerMode),
    [value, pickerMode]
  );

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (event.type === "dismissed" || !date) {
      return;
    }

    onChangeText(formatDate(date, pickerMode));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Pressable
        onPress={() => setShowPicker(true)}
        style={[styles.input, error && styles.inputError]}
      >
        <Text style={[styles.valueText, !value && styles.placeholderText]}>
          {value || placeholder}
        </Text>
      </Pressable>

      {showPicker && (
        <View style={styles.pickerContainer}>
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />

          {Platform.OS === "ios" && (
            <Pressable
              style={styles.doneButton}
              onPress={() => setShowPicker(false)}
            >
              <Text style={styles.doneText}>Listo</Text>
            </Pressable>
          )}
        </View>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: EPN_COLORS.primary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: EPN_COLORS.border,
    borderRadius: EPN_UI.inputRadius,
    padding: 12,
    backgroundColor: EPN_COLORS.card,
  },
  inputError: {
    borderColor: EPN_COLORS.danger,
  },
  valueText: {
    fontSize: 16,
    color: EPN_COLORS.text,
  },
  placeholderText: {
    color: EPN_COLORS.textMuted,
  },
  pickerContainer: {
    marginTop: 8,
    backgroundColor: EPN_COLORS.card,
    borderRadius: EPN_UI.inputRadius,
  },
  doneButton: {
    alignSelf: "flex-end",
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  doneText: {
    color: EPN_COLORS.primary,
    fontWeight: "600",
    fontSize: 14,
  },
  errorText: {
    color: EPN_COLORS.danger,
    fontSize: 12,
    marginTop: 4,
  },
});
