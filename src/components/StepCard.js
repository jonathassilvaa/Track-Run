import { Text, TouchableOpacity, View } from "react-native";
import { colors } from "@/src/styles/colors";

export const StepCard = ({ step, index, onRemove }) => {
  const minutes = step.duration / 60;

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 15,
        borderRadius: 12,
        backgroundColor: colors.card,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
      }}
    >
      <Text style={{ color: colors.text }}>
        {index + 1}. {step.type === "run" ? "🏃 Corrida" : "🚶 Caminhada"} - {minutes} min
      </Text>

      <TouchableOpacity onPress={() => onRemove(step.id)}>
        <Text style={{ color: "red" }}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
};
