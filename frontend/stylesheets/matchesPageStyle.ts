import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0A0A14",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1C1C2E",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBtn: { padding: 4 },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  headerSub: {
    color: "#8A8A9A",
    fontSize: 13,
    marginTop: 2,
    textAlign: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptySubtitle: {
    color: "#8A8A9A",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: "#1C1C2E",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2E44",
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nickname: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  role: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "500",
  },
  city: {
    color: "#8A8A9A",
    fontSize: 12,
  },
  right: {
    alignItems: "flex-end",
    gap: 6,
  },
  matchBadge: {
    backgroundColor: "rgba(255, 77, 103, 0.15)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(255, 77, 103, 0.3)",
  },
  matchBadgeText: {
    color: "#FF6B8A",
    fontSize: 11,
    fontWeight: "600",
  },
  matchDate: {
    color: "#8A8A9A",
    fontSize: 11,
  },
});