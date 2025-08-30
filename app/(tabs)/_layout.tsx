import { Stack, Link } from "expo-router";
import React from "react";
import { Text } from "react-native";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#2A7C2A" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      {/* Tela Inicial */}
      <Stack.Screen
        name="index"
        options={{
          title: "Meus Medicamentos",
          headerRight: () => (
            <Link href="/user" style={{ marginRight: 16 }}>
              <Text style={{ color: "#fff", fontSize: 24 }}>👤</Text>
            </Link>
          ),
        }}
      />

      {/* Tela de Adicionar Remédio */}
      <Stack.Screen
        name="add"
        options={{
          title: "Adicionar Remédio",
        }}
      />

      {/* Tela de Editar Remédio */}
      <Stack.Screen
        name="edit"
        options={{
          title: "Editar Remédio",
        }}
      />

      {/* Tela de Usuário */}
      <Stack.Screen
        name="user"
        options={{
          title: "Informações do Usuário",
        }}
      />
    </Stack>
  );
}
