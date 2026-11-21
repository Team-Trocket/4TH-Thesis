import { StyleSheet, Text, View } from "react-native";

import { Colors, FontSize, Radius, Spacing } from "../../theme/theme";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  accentColor?: string;
}

export default function StatCard({
  label,
  value,
  description,
  accentColor = Colors.electricBlue,
}: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.indicator, { backgroundColor: accentColor }]} />

      <Text style={styles.label}>{label}</Text>

      <Text style={styles.value}>{value}</Text>

      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 130,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: Spacing.md,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  value: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
    marginTop: Spacing.sm,
  },
  description: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
  },
});
