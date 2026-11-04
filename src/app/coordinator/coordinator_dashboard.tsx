import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function CoordinatorDashboard() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome!</Text>
            <Text style={styles.subtitle}>Coordinator Dashboard</Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileName}>Coordinator</Text>
            <Text style={styles.profileRole}>Department Coordinator</Text>
          </View>
        </View>

        <View style={styles.departmentCard}>
          <Text style={styles.cardLabel}>YOUR DEPARTMENT</Text>
          <Text style={styles.departmentName}>Department will appear here</Text>
          <Text style={styles.departmentDescription}>
            You can manage students and OJT activities assigned to your
            department.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Department Overview</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Total Students</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Assigned to Companies</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Pending Tasks</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Management</Text>

        <Pressable
          style={styles.actionCard}
          onPress={() => router.push("./coordinator/students")}
        >
          <Text style={styles.actionTitle}>Manage Students</Text>
          <Text style={styles.actionDescription}>
            Add student accounts and manage your department's students.
          </Text>
          <Text style={styles.actionArrow}>→</Text>
        </Pressable>

        <Pressable style={styles.actionCard}>
          <Text style={styles.actionTitle}>Manage OJT Companies</Text>
          <Text style={styles.actionDescription}>
            View companies and manage student OJT assignments.
          </Text>
        </Pressable>

        <Pressable style={styles.actionCard}>
          <Text style={styles.actionTitle}>Review Student Tasks</Text>
          <Text style={styles.actionDescription}>
            Check submitted tasks and student accomplishments.
          </Text>
        </Pressable>

        <Pressable
          style={styles.logoutButton}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1730",
  },
  content: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 15,
    marginBottom: 28,
  },
  welcome: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#A9B9D3",
    fontSize: 15,
    marginTop: 5,
  },
  profile: {
    alignItems: "flex-end",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  profileRole: {
    color: "#A9B9D3",
    fontSize: 13,
    marginTop: 4,
  },
  departmentCard: {
    backgroundColor: "#203B63",
    padding: 24,
    borderRadius: 12,
    marginBottom: 28,
  },
  cardLabel: {
    color: "#8FB8FF",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  departmentName: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 10,
  },
  departmentDescription: {
    color: "#C2D0E5",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    minWidth: 150,
    backgroundColor: "#162642",
    padding: 20,
    borderRadius: 10,
  },
  statNumber: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#A9B9D3",
    fontSize: 13,
    marginTop: 7,
  },
  actionCard: {
    backgroundColor: "#162642",
    padding: 20,
    borderRadius: 10,
    marginBottom: 12,
  },
  actionTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  actionDescription: {
    color: "#A9B9D3",
    fontSize: 14,
    marginTop: 7,
    lineHeight: 20,
  },
  actionArrow: {
    color: "#75A7FF",
    fontSize: 22,
    marginTop: 8,
  },
  logoutButton: {
    backgroundColor: "#9D3545",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 25,
  },
  logoutText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
