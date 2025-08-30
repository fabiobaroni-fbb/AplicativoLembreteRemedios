import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditMedicine() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [recurrence, setRecurrence] = useState("");
  const [notes, setNotes] = useState("");

  // Carregar medicamento existente
  useEffect(() => {
    const loadMedicine = async () => {
      try {
        const data = await AsyncStorage.getItem("@medications");
        if (data) {
          const medications = JSON.parse(data);
          const med = medications.find((m: any) => m.id === id);
          if (med) {
            setName(med.name);
            setTime(med.time);
            setRecurrence(med.recurrence || "");
            setNotes(med.notes || "");
          }
        }
      } catch (error) {
        console.log("Erro ao carregar medicamento:", error);
        Alert.alert(
          "Erro",
          "Não foi possível carregar os dados do medicamento."
        );
      }
    };
    loadMedicine();
  }, [id]);

  const handleSave = async () => {
    if (!name || !time) {
      Alert.alert(
        "Atenção",
        "Preencha ao menos o nome e o horário do remédio."
      );
      return;
    }

    try {
      const data = await AsyncStorage.getItem("@medications");
      const medications = data ? JSON.parse(data) : [];

      const updatedMeds = medications.map((m: any) =>
        m.id === id ? { ...m, name, time, recurrence, notes } : m
      );

      await AsyncStorage.setItem("@medications", JSON.stringify(updatedMeds));

      Alert.alert("Sucesso", "Medicamento atualizado com sucesso!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      console.log("Erro ao atualizar medicamento:", error);
      Alert.alert("Erro", "Não foi possível atualizar o medicamento.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Medicamento</Text>

      <Text style={styles.label}>Nome do Remédio:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Dipirona"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Horário:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 08:00"
        value={time}
        onChangeText={setTime}
      />

      <Text style={styles.label}>Recorrência (em dias):</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 1 (diariamente)"
        value={recurrence}
        onChangeText={setRecurrence}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Quantidade / Observações:</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Ex: 1 comprimido após o café"
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <View style={{ marginTop: 16 }}>
        <Button title="Salvar alterações" onPress={handleSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 14,
    fontSize: 16,
  },
});
