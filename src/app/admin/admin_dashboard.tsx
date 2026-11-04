import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const stats = [
  { label: "Departments", value: "0", color: "#DBEAFE" },
  { label: "Coordinators", value: "0", color: "#D1FAE5" },
  { label: "Students", value: "0", color: "#F3E8FF" },
];

export default function AdminDashboard() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>NCC-OJT MANAGEMENT</Text>
          <Text style={styles.title}>Admin Dashboard</Text>
          <Text style={styles.subtitle}>Manage departments and access.</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeLabel}>SYSTEM ADMINISTRATOR</Text>
        <Text style={styles.welcomeTitle}>Welcome, Admin!</Text>
        <Text style={styles.welcomeDescription}>
          Manage coordinator access and keep each department's OJT records
          separate.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>System Overview</Text>

      <View style={styles.statsContainer}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: stat.color }]} />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Administration</Text>

      <Pressable
        style={styles.actionCard}
        onPress={() => router.push("/admin/coordinators")}
      >
        <View style={[styles.actionIcon, { backgroundColor: "#DBEAFE" }]}>
          <Text style={styles.actionIconText}>C</Text>
        </View>
        <View style={styles.actionTextContainer}>
          <Text style={styles.actionTitle}>Manage Coordinators</Text>
          <Text style={styles.actionDescription}>
            Create accounts and grant department access.
          </Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </Pressable>

      <Pressable
        style={styles.actionCard}
        onPress={() => router.push("/admin/departments")}
      >
        <View style={[styles.actionIcon, { backgroundColor: "#D1FAE5" }]}>
          <Text style={styles.actionIconText}>D</Text>
        </View>
        <View style={styles.actionTextContainer}>
          <Text style={styles.actionTitle}>Manage Departments</Text>
          <Text style={styles.actionDescription}>
            Organize departments and their coordinators.
          </Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </Pressable>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Department Data Protection</Text>
        <Text style={styles.noticeDescription}>
          Coordinators will only be able to manage students and OJT records
          within their assigned departments.
        </Text>
      </View>

      <Text style={styles.footer}>Northeastern Cebu Colleges</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F6FC" },
  content: {
    padding: 22,
    paddingTop: 48,
    paddingBottom: 36,
    maxWidth: 900,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "800",
    color: "#52698B",
    marginBottom: 7,
  },
  title: { fontSize: 27, fontWeight: "800", color: "#122342" },
  subtitle: { fontSize: 13, color: "#71809A", marginTop: 6 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: "#173B72",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontSize: 19, fontWeight: "800" },
  welcomeCard: {
    backgroundColor: "#173B72",
    padding: 24,
    borderRadius: 20,
    marginBottom: 28,
  },
  welcomeLabel: {
    color: "#BFD5FA",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 12,
  },
  welcomeDescription: {
    color: "#D9E5F8",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172944",
    marginBottom: 14,
  },
  statsContainer: { flexDirection: "row", gap: 10, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E7ECF4",
  },
  statIcon: { width: 12, height: 12, borderRadius: 4, marginBottom: 12 },
  statValue: { fontSize: 25, fontWeight: "800", color: "#142541" },
  statLabel: { fontSize: 11, color: "#71809A", marginTop: 5 },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E7ECF4",
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  actionIconText: { fontSize: 17, fontWeight: "800", color: "#173B72" },
  actionTextContainer: { flex: 1, marginLeft: 13 },
  actionTitle: { fontSize: 14, fontWeight: "800", color: "#1C2D49" },
  actionDescription: {
    fontSize: 12,
    color: "#71809A",
    marginTop: 5,
    lineHeight: 18,
  },
  arrow: { fontSize: 27, color: "#8795AA", marginLeft: 8 },
  notice: {
    backgroundColor: "#E8F1FF",
    borderRadius: 15,
    padding: 18,
    marginTop: 12,
  },
  noticeTitle: { fontSize: 14, fontWeight: "800", color: "#204B87" },
  noticeDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: "#45638D",
    marginTop: 7,
  },
  footer: {
    textAlign: "center",
    color: "#8A96A9",
    fontSize: 11,
    marginTop: 28,
  },
});
