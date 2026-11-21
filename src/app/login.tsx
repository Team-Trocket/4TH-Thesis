import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

import LoginView from "../components/auth/LoginView";
import { apiRequest } from "../services/api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert(
        "Missing Information",
        "Please enter your email and password.",
      );
      return;
    }

    try {
      setLoading(true);

      const response = await apiRequest("/login", "POST", {
        email: cleanEmail,
        password,
      });

      await AsyncStorage.setItem("auth_token", response.token);
      await AsyncStorage.setItem("auth_user", JSON.stringify(response.user));

      if (response.user.role === "admin") {
        router.replace("/admin/admin_dashboard");
      } else if (response.user.role === "coordinator") {
        router.replace("/coordinator/coordinator_dashboard");
      } else if (response.user.role === "student") {
        router.replace("/student/student_dashboard" as any);
      } else {
        await AsyncStorage.removeItem("auth_token");
        await AsyncStorage.removeItem("auth_user");

        Alert.alert(
          "Login Failed",
          "Your account has an invalid role. Please contact the system administrator.",
        );
      }
    } catch (error) {
      Alert.alert(
        "Login Failed",
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginView
      email={email}
      password={password}
      showPassword={showPassword}
      loading={loading}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onTogglePassword={() => setShowPassword((previous) => !previous)}
      onLogin={handleLogin}
    />
  );
}
