import { StyleSheet, Text, TextInput, TextStyle, View } from "react-native";
import React, { FC } from "react";
import { AppColors } from "../../styles/colors";
import { s, vs } from "react-native-size-matters";

interface AppTextInputProps {
  value: string;
  placeholder: string;
  secureTextEntry: boolean;
  onChangeText: (text: string) => void;
  keyboardType: "numeric" | "email-address" | "default";
  style?: TextStyle;
}
const AppTextInput: FC<AppTextInputProps> = ({
  value,
  placeholder,
  secureTextEntry,
  onChangeText,
  keyboardType,
  style,
}) => {
  return (
    <TextInput
      value={value}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      style={[styles.input, style]}
    />
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  input: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    height: vs(40),
    borderRadius: s(25),
    paddingHorizontal: s(15),
    fontSize: s(16),
    width: "100%",
    marginBottom: vs(10),
    borderColor: AppColors.borderColor,
  },
});
