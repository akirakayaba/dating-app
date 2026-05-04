import React from "react";
import {
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { s } from "@/stylesheets/profilePagesStyles";

export function SectionHeader({
  title,
  onEdit,
  editing,
}: {
  title: string;
  onEdit: () => void;
  editing: boolean;
}) {
  return (
    <View style={s.sectionHeader}>
      <Text style={s.sectionTitle}>{title}</Text>
      <TouchableOpacity onPress={onEdit} style={s.editBtn}>
        <Ionicons
          name={editing ? "checkmark-circle" : "pencil"}
          size={18}
          color={editing ? "#6C63FF" : "#8A8A9A"}
        />
        <Text style={[s.editBtnText, editing && { color: "#6C63FF" }]}>
          {editing ? "Done" : "Edit"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}