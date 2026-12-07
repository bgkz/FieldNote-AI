import { Text, View, TextInput, Button } from "react-native";
import { useState } from "react";

import { API_BASE_URL } from "@/config/api";

export default function LoginView() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin() {
    setErrorMessage("");
    try {
      const response = await fetch(API_BASE_URL + "/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login erfolgreich");
      } else {
        if (response.status == 422) {
          setErrorMessage("Please check your input.");
          return;
        }
        setErrorMessage(data.detail);
        return;
      }
    } catch {
      setErrorMessage("Service unavaible, please try later");
    }
  }

  return (
    <View
      style={{
        width: "100%",
        flexDirection: "column",
        gap: 16,
        padding: 16,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Text style={{ width: 100, color: "#000000" }}>Username:</Text>

        <TextInput
          autoCapitalize="none"
          style={{ flex: 1, borderWidth: 1, padding: 12 }}
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Text style={{ width: 100, color: "#000000" }}>Password:</Text>

        <TextInput
          secureTextEntry
          autoCapitalize="none"
          style={{ flex: 1, borderWidth: 1, padding: 12 }}
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <Button title="Einloggen" onPress={() => handleLogin()} />
      {errorMessage ? (
        <Text
          style={{
            color: "#b91c1c",
            backgroundColor: "#fee2e2",
            padding: 12,
            borderRadius: 8,
            marginTop: 12,
            fontWeight: "600",
            textAlign: "center",
            width: "100%",
          }}
        >
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
}
