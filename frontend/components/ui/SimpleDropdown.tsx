import React, { useState } from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { accountStyle } from "@/stylesheets/accountStyle";

export function SimpleDropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <TouchableOpacity style={accountStyle.dropdown} onPress={() => setOpen(!open)}>
        <Text
          style={value ? accountStyle.dropdownSelected : accountStyle.dropdownPlaceholder}
        >
          {value || label}
        </Text>
        <Text style={accountStyle.dropdownChevron}>{open ? "▲" : "▼"}</Text>
      </TouchableOpacity>
      {open && (
        <View style={accountStyle.dropdownList}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={accountStyle.dropdownItem}
              onPress={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              <Text style={accountStyle.dropdownItemText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}