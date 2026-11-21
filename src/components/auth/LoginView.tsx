import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import {
    ActivityIndicator,
    Animated,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import styles from "../../styles/login.styles";
import { Colors } from "../../theme/theme";

const screenHeight = Dimensions.get("window").height;

interface LeafProps {
  left: string;
  size: number;
  duration: number;
  delay: number;
  symbol: string;
}

function FallingLeaf({ left, size, duration, delay, symbol }: LeafProps) {
  const fallAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fallingLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(fallAnimation, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.timing(fallAnimation, {
          toValue: 0,
          duration: 1,
          useNativeDriver: true,
        }),
      ]),
      {
        iterations: -1,
      },
    );

    const animation = Animated.sequence([Animated.delay(delay), fallingLoop]);

    animation.start();

    return () => {
      animation.stop();
    };
  }, [fallAnimation, duration, delay]);

  const translateY = fallAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-80, screenHeight + 100],
  });

  const translateX = fallAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [-15, 20, -10],
  });

  const rotate = fallAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["0deg", "180deg", "360deg"],
  });

  const opacity = fallAnimation.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 1, 1, 0],
  });

  return (
    <Animated.Text
      style={[
        styles.leaf,
        {
          left,
          fontSize: size,
          opacity,
          transform: [{ translateY }, { translateX }, { rotate }],
        },
      ]}
    >
      {symbol}
    </Animated.Text>
  );
}

const autumnLeaves: LeafProps[] = [
  { left: "5%", size: 25, duration: 8500, delay: 0, symbol: "🍂" },
  { left: "18%", size: 20, duration: 10500, delay: 1800, symbol: "🍁" },
  { left: "32%", size: 28, duration: 9200, delay: 3500, symbol: "🍂" },
  { left: "48%", size: 19, duration: 11000, delay: 900, symbol: "🍁" },
  { left: "65%", size: 26, duration: 9700, delay: 2600, symbol: "🍂" },
  { left: "80%", size: 22, duration: 11500, delay: 1200, symbol: "🍁" },
  { left: "93%", size: 29, duration: 8900, delay: 4200, symbol: "🍂" },
];

interface LoginViewProps {
  email: string;
  password: string;
  showPassword: boolean;
  loading: boolean;

  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onLogin: () => void;
}

export default function LoginView({
  email,
  password,
  showPassword,
  loading,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onLogin,
}: LoginViewProps) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar style="light" />

      {/* Falling leaves background */}
      <View style={styles.leavesContainer} pointerEvents="none">
        {autumnLeaves.map((leaf, index) => (
          <FallingLeaf key={index} {...leaf} />
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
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

          {/* Login Form */}
          <View style={styles.form}>
            <Text style={styles.formTitle}>Sign In</Text>
            <Text style={styles.formSubtitle}>
              Enter your account credentials to continue.
            </Text>

            <Text style={styles.label}>Email Address</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={Colors.textMuted}
              value={email}
              onChangeText={onEmailChange}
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
                placeholderTextColor={Colors.textMuted}
                value={password}
                onChangeText={onPasswordChange}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!loading}
              />

              <Pressable onPress={onTogglePassword} disabled={loading}>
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
              onPress={onLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </Pressable>

            <Text style={styles.footerNote}>
              Authorized users only. Contact your department coordinator or
              system administrator if you need account access.
            </Text>
          </View>

          <Text style={styles.footer}>Northeastern Cebu Colleges</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
