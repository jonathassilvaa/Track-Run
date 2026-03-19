import { useState } from "react";

export const useTrainingBuilder = () => {
  const [series,setSeries] = useState([]);

  const addStep = (type,duration) => {
    const newStep = {
      id: Date.now().toString(),
      type,
      duration,
    };

    setSeries((prev) => [...prev,newStep])

  };

    const removeStep = (id) => {
      setSeries((prev) => prev.filter((step) => step.id !== id));
    };

    const updateStep = (id, newData) => {
      setSeries((prev) =>
        prev.map((step) => 
        step.id === id ? {...step, ...newData } : step))
    }

    const resetSeries = () => {
      setSeries([]);
    }

    return {
        series,
        addStep,
        removeStep,
        updateStep,
        resetSeries,


  }
}