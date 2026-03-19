import { colors } from "@/src/styles/colors";
import { Text, TouchableOpacity } from "react-native";

export const CustomButton = ({ label, onPress, variant = "primary", disabled }) => {
  const backgroundColor =
    variant === "primary"
      ? colors.primary
      : variant === "success"
      ? colors.success
      : colors.gray;

  const textColor = variant === "secondary" ? colors.text : "#fff";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={{
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 10,
        margin: 5,
        borderRadius: 12,
        justifyContent : "center",
        alignItems: "center",
        maxHeight: 50,
        minHeight : 50,
        backgroundColor: disabled ? "#9ca3af" : backgroundColor,
      }}
    >
      <Text style={{ color: textColor, fontWeight: "bold" }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
