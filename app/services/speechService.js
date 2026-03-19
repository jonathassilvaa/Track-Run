import * as Speech from "expo-speech";

export const speak = (text) => {
  Speech.stop(); // evita sobreposição
  Speech.speak(text, {
    language: "en-US", // voz padrão fitness
    rate: 0.9,         // velocidade (0.5 - 1.5)
    pitch: 1.0,        // tom
  });
};