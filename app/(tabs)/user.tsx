import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Linking,
  Platform,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function UserScreen() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [secondaryPhone, setSecondaryPhone] = useState("");
  const [observations, setObservations] = useState("");
  const [address, setAddress] = useState("");

  // Carregar dados do usuário
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const data = await AsyncStorage.getItem("@user");
        if (data) {
          const user = JSON.parse(data);
          setName(user.name || "");
          setAge(user.age || "");
          setGender(user.gender || "");
          setPhone(user.phone || "");
          setSecondaryPhone(user.secondaryPhone || "");
          setObservations(user.observations || "");
          setAddress(user.address || "");
        }
      } catch (error) {
        console.log("Erro ao carregar dados do usuário:", error);
      }
    };
    loadUserData();
  }, []);

  // Salvar dados
  const handleSave = async () => {
    if (!name || !phone) {
      Alert.alert("Atenção", "Preencha ao menos nome e telefone principal.");
      return;
    }
    try {
      const user = {
        name,
        age,
        gender,
        phone,
        secondaryPhone,
        observations,
        address,
      };
      await AsyncStorage.setItem("@user", JSON.stringify(user));
      Alert.alert("Sucesso", "Dados salvos com sucesso!");
    } catch (error) {
      console.log("Erro ao salvar dados do usuário:", error);
      Alert.alert("Erro", "Não foi possível salvar os dados.");
    }
  };

  // Ligar para emergência
  const handleCall = () => {
    if (!phone) {
      Alert.alert("Atenção", "Nenhum número de telefone informado.");
      return;
    }
    const phoneNumber =
      Platform.OS === "android" ? `tel:${phone}` : `telprompt:${phone}`;
    Linking.openURL(phoneNumber);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Informações do Usuário</Text>

      <Text style={styles.label}>Nome completo:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: João da Silva"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Idade:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 75"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Gênero:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Masculino/Feminino"
        value={gender}
        onChangeText={setGender}
      />

      <Text style={styles.label}>Telefone principal:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 11987654321"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Telefone secundário:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 11987654322"
        value={secondaryPhone}
        onChangeText={setSecondaryPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Observações médicas:</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Ex: Alergia a penicilina"
        value={observations}
        onChangeText={setObservations}
        multiline
      />

      <Text style={styles.label}>Endereço:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Rua das Flores, 123"
        value={address}
        onChangeText={setAddress}
      />

      <View style={{ marginTop: 20 }}>
        <Button title="Salvar dados" onPress={handleSave} />
      </View>

      <View style={{ marginTop: 16 }}>
        <Button
          title="Ligar para emergência"
          color="red"
          onPress={handleCall}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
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
