import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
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

      // Send login credentials to Laravel
      const response = await apiRequest("/login", "POST", {
        email: cleanEmail,
        password: password,
      });

      // Save authentication token and user information
      await AsyncStorage.setItem("auth_token", response.token);
      await AsyncStorage.setItem("auth_user", JSON.stringify(response.user));

      // Redirect based on user role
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>NCC</Text>
          </View>

          <Text style={styles.appName}>NCC-OJT</Text>
          <Text style={styles.appSubtitle}>MANAGEMENT SYSTEM</Text>

          <Text style={styles.welcome}>Welcome Back!</Text>
          <Text style={styles.description}>
            Sign in to manage your on-the-job training.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#8A94A6"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#8A94A6"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              editable={!loading}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              <Text style={styles.showPassword}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && !loading && styles.buttonPressed,
              loading && styles.buttonDisabled,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </Pressable>

          <Text style={styles.footerNote}>
            Authorized users only. Contact your department coordinator or system
            administrator if you need account access.
          </Text>
        </View>

        <Text style={styles.footer}>Northeastern Cebu Colleges</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1730",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    alignItems: "center",
    width: "100%",
    maxWidth: 460,
    marginBottom: 28,
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  logoText: {
    fontSize: 23,
    fontWeight: "900",
    color: "#173B72",
    letterSpacing: 1,
  },
  appName: {
    fontSize: 29,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  appSubtitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#AFC5EB",
    letterSpacing: 3,
    marginTop: 5,
  },
  welcome: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "700",
    marginTop: 34,
  },
  description: {
    color: "#B8C4D9",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 23,
    borderRadius: 22,
    width: "100%",
    maxWidth: 460,
  },
  label: {
    color: "#24334D",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
  },
  input: {
    height: 51,
    borderWidth: 1,
    borderColor: "#DCE2EC",
    borderRadius: 11,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#17233B",
    marginBottom: 21,
    backgroundColor: "#FAFBFD",
  },
  passwordContainer: {
    height: 51,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCE2EC",
    borderRadius: 11,
    paddingHorizontal: 14,
    marginBottom: 24,
    backgroundColor: "#FAFBFD",
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: "#17233B",
  },
  showPassword: {
    color: "#315FA5",
    fontWeight: "700",
    fontSize: 12,
    padding: 5,
  },
  loginButton: {
    height: 52,
    backgroundColor: "#2457A7",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  footerNote: {
    color: "#758198",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 18,
  },
  footer: {
    color: "#9CAEC9",
    fontSize: 12,
    textAlign: "center",
    marginTop: 26,
  },
});
