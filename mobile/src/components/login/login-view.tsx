import { Text, View, TextInput, Button } from "react-native";
import { useState } from "react";

export default function LoginView() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(): void {
    alert("login yey");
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
    </View>
  );
}
