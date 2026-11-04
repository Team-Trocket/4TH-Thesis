import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>NCC</Text>
          </View>
          <Text style={styles.schoolName}>NORTHEASTERN CEBU COLLEGES</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.welcome}>WELCOME TO</Text>

          <Text style={styles.title}>NCC OJT{"\n"}Management System</Text>

          <Text style={styles.description}>
            A convenient way to manage and monitor your On-the-Job Training
            activities, student records, and accomplishments.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Your OJT Journey Starts Here</Text>
          <Text style={styles.infoText}>
            Access your account to manage OJT activities and stay updated with
            your training progress.
          </Text>
        </View>

        <Text style={styles.footer}>© Northeastern Cebu Colleges</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1730",
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 55,
  },
  logoCircle: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoText: {
    color: "#0B1730",
    fontSize: 25,
    fontWeight: "900",
  },
  schoolName: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
    textAlign: "center",
  },
  hero: {
    width: "100%",
    maxWidth: 500,
    alignItems: "center",
  },
  welcome: {
    color: "#8EA8D8",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 3,
    marginBottom: 15,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 46,
    marginBottom: 20,
  },
  description: {
    color: "#B8C5D9",
    fontSize: 15,
    lineHeight: 25,
    textAlign: "center",
    marginBottom: 35,
    maxWidth: 420,
  },
  button: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#3B82F6",
    paddingVertical: 17,
    paddingHorizontal: 25,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  arrow: {
    color: "#FFFFFF",
    fontSize: 22,
    marginLeft: 12,
  },
  infoCard: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#142544",
    borderRadius: 15,
    padding: 22,
    marginTop: 45,
    borderWidth: 1,
    borderColor: "#263B5E",
  },
  infoTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 9,
    textAlign: "center",
  },
  infoText: {
    color: "#AAB9D0",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
  },
  footer: {
    color: "#71829D",
    fontSize: 12,
    marginTop: 35,
  },
});
