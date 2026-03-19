import { Text, TouchableOpacity } from "react-native";
import { colors } from "@/src/styles/colors";

export const SelectableButton = ({ label, selected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        flex: 1,
        padding: 12,
        borderRadius: 12,
        alignItems: "center",
        backgroundColor: selected ? colors.primary : colors.gray,
      }}
    >
      <Text
        style={{
          color: selected ? "#fff" : colors.text,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};
