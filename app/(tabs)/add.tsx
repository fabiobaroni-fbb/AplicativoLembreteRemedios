import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid"; // Import UUID compatível com React Native

export default function AddMedicine() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [recurrence, setRecurrence] = useState("");
  const [notes, setNotes] = useState("");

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

      const newMedicine = {
        id: uuid.v4().toString(), // ID único compatível
        name,
        time,
        recurrence,
        notes,
      };

      medications.push(newMedicine);
      await AsyncStorage.setItem("@medications", JSON.stringify(medications));

      Alert.alert("Sucesso", "Medicamento adicionado com sucesso!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      console.log("Erro ao salvar medicamento:", error);
      Alert.alert("Erro", "Não foi possível salvar o medicamento.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Medicamento</Text>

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
        <Button title="Salvar" onPress={handleSave} />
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
