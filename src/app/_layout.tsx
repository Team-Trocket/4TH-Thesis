import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppDataProvider } from "../context/AppDataContext";

export default function RootLayout() {
  return (
    <AppDataProvider>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#0B1730",
          },
        }}
      />
    </AppDataProvider>
  );
}
