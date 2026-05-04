import { KeyboardTypeOptions, TextInput } from "react-native";
import { accountStyle } from "@/stylesheets/accountStyle";

export function StyledInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType = "default",
  editable = true,
}: {
  placeholder: string;
  value: string;
  onChangeText?: (v: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
}) {
  return (
    <TextInput
      style={accountStyle.input}
      placeholder={placeholder}
      placeholderTextColor="#8A8A9A"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      editable={editable}
    />
  );
}