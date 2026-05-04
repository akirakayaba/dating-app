import React from "react";
import {
  Text,
  View,
} from "react-native";
import { s } from "@/stylesheets/profilePagesStyles";

export function InfoRow({
  label,
  value,
  multiline,
}: {
  label: string;
  value: string;
  multiline?: boolean;
}) {
  return (
    <View style={s.infoRow}>
      <Text style={s.infoLabel}>{label}</Text>
      <Text
        style={[s.infoValue, multiline && { flex: 1 }]}
        numberOfLines={multiline ? undefined : 1}
      >
        {value || "—"}
      </Text>
    </View>
  );
}