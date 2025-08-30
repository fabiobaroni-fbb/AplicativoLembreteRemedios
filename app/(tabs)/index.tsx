import React, { useState, useCallback } from "react";
import {
  ScrollView,
  View,
  Text,
  Button,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

type Medicine = {
  id: string;
  name: string;
  time: string;
  notes?: string;
  recurrence?: string;
};

export default function HomeScreen() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Carregar dados sempre que a tela ganhar foco
  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          // Nome do usuário
          const userData = await AsyncStorage.getItem("@user");
          if (userData) {
            const user = JSON.parse(userData);
            setUserName(user.name || "");
          }

          // Lista de medicamentos
          const medsData = await AsyncStorage.getItem("@medications");
          if (medsData) {
            setMedicines(JSON.parse(medsData));
          }
        } catch (error) {
          console.log("Erro ao carregar dados:", error);
        }
      };

      loadData();
    }, [])
  );

  // Excluir medicamento com confirmação
  const handleDelete = (id: string) => {
    Alert.alert(
      "Excluir medicamento",
      "Tem certeza que deseja excluir este medicamento?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            const updatedMeds = medicines.filter((m) => m.id !== id);
            setMedicines(updatedMeds);
            await AsyncStorage.setItem(
              "@medications",
              JSON.stringify(updatedMeds)
            );
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcome}>Olá, {userName || "usuário"}! 👋</Text>
      <Text style={styles.subtitle}>
        Aqui estão seus medicamentos cadastrados:
      </Text>

      {medicines.length === 0 ? (
        <Text style={styles.noMeds}>Nenhum medicamento cadastrado ainda.</Text>
      ) : (
        medicines.map((med) => (
          <View key={med.id} style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                setExpandedId(expandedId === med.id ? null : med.id)
              }
            >
              <Text style={styles.cardTitle}>{med.name}</Text>
              <Text style={styles.cardTime}>⏰ {med.time}</Text>
            </TouchableOpacity>

            {expandedId === med.id && (
              <View style={styles.details}>
                <Text style={styles.detailText}>
                  Recorrência: {med.recurrence || "—"}
                </Text>
                <Text style={styles.detailText}>
                  Observações: {med.notes || "—"}
                </Text>

                <View style={styles.actionButtons}>
                  <Button
                    title="Editar"
                    onPress={() =>
                      router.push({ pathname: "/edit", params: { id: med.id } })
                    }
                  />
                  <Button
                    title="Excluir"
                    color="red"
                    onPress={() => handleDelete(med.id)}
                  />
                </View>
              </View>
            )}
          </View>
        ))
      )}

      <View style={{ marginTop: 20 }}>
        <Button
          title="➕ Adicionar medicamento"
          onPress={() => router.push("/add")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  welcome: { fontSize: 24, fontWeight: "bold", marginBottom: 6 },
  subtitle: { fontSize: 18, color: "gray", marginBottom: 12 },
  noMeds: { fontSize: 16, color: "gray", marginTop: 10, marginBottom: 20 },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 20, fontWeight: "bold" },
  cardTime: { fontSize: 16, color: "gray", marginTop: 4 },
  details: { marginTop: 10 },
  detailText: { fontSize: 16, color: "#333", marginBottom: 4 },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
});
