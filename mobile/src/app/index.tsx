import { Text, View, TextInput } from "react-native";
import LoginView from "./../components/login/login-view";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
        gap: 50,
      }}
    >
      <Text style={{ fontSize: 28, color: "#000000" }}>
        Welcome to FieldNote AI!!!!
      </Text>
      <LoginView />
    </View>
  );
}
