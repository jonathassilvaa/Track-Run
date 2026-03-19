import { useState } from "react";
import { FlatList, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTrainingBuilder } from "../../src/hooks/useTrainingBuilder";
import { useTrainingTimer } from "../../src/hooks/useTrainingTimer";

import { CustomButton } from "../../src/components/CustomButton";
import { SelectableButton } from "../../src/components/SelectableButton";
import { StepCard } from "../../src/components/StepCard";
import { colors } from "../../src/styles/colors.js";

export default function TrainingScreen() {
  const { series, addStep, removeStep, resetSeries } = useTrainingBuilder();

  const { currentStep, timeLeft, isRunning, start, pause, reset } =
    useTrainingTimer(series);

  const [selectedType, setSelectedType] = useState("run");
  const [duration, setDuration] = useState("");

  const handleAdd = () => {
    if (!duration) return;
    const minutes = Number(duration);
    if (!Number.isFinite(minutes) || minutes <= 0) return;
    addStep(selectedType, Math.round(minutes * 60));
    setDuration("");
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      
      <Text style={{ fontSize: 20, fontWeight: "bold", color: colors.text }}>
        Criar Série
      </Text>

      <View style={{ flexDirection: "row", gap: 10, marginVertical: 10 }}>
        <SelectableButton
          label="🏃 Corrida"
          selected={selectedType === "run"}
          onPress={() => setSelectedType("run")}
        />
        <SelectableButton
          label="🚶 Caminhada"
          selected={selectedType === "walk"}
          onPress={() => setSelectedType("walk")}
        />
      </View>

      <TextInput
        placeholder="Duração (minutos)"
        placeholderTextColor={colors.textSecondary}
        keyboardType="numeric"
        value={duration}
        onChangeText={setDuration}
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          padding: 14,
          borderRadius: 12,
          backgroundColor: colors.card,
          color: colors.text,
        }}
      />

      <CustomButton label="Adicionar" onPress={handleAdd} />

      <FlatList
        data={series}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 10 }}
        renderItem={({ item, index }) => (
          <StepCard step={item} index={index} onRemove={removeStep} />
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.textSecondary }}>
            Nenhuma etapa adicionada.
          </Text>
        }
      />

      <CustomButton label="Limpar Série" onPress={resetSeries} variant="secondary" />

      <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 20 }}>
        Execução
      </Text>

      <Text style={{ color: colors.textSecondary }}>
        {currentStep
          ? currentStep.type === "run"
            ? "Correndo"
            : "Caminhando"
          : "Nenhuma série"}
      </Text>

      <Text
        style={{
          fontSize: 64,
          fontWeight: "bold",
          color: colors.text,
          textAlign: "center",
        }}
      >
        {formatTime(timeLeft)}
      </Text>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <CustomButton label="Start" onPress={start} variant="success" disabled={isRunning} />
        <CustomButton label="Pause" onPress={pause} variant="secondary" disabled={!isRunning} />
        <CustomButton label="Reset" onPress={reset} />
      </View>
    </SafeAreaView>
  );
}
