import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0A0A14" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { color: "#8A8A9A", fontSize: 14 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1C1C2E",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "700", textAlign: "center" },
  headerSub: { color: "#8A8A9A", fontSize: 12 },
  backBtn: { padding: 4 },
  logoutBtn: { padding: 4 },

  scroll: { padding: 16, gap: 16 },

  avatarSection: { alignItems: "center", paddingVertical: 16, gap: 8 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#FFFFFF", fontSize: 32, fontWeight: "700" },
  avatarName: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  memberTypeBadge: {
    backgroundColor: "rgba(108,99,255,0.2)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.4)",
  },
  memberTypeText: { color: "#A78BFA", fontSize: 12, fontWeight: "600" },

  card: {
    backgroundColor: "#1C1C2E",
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#2E2E44",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  sectionTitle: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  editBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  editBtnText: { color: "#8A8A9A", fontSize: 13, fontWeight: "600" },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#2E2E44",
    gap: 12,
  },
  infoLabel: { color: "#8A8A9A", fontSize: 13, width: 110, flexShrink: 0 },
  infoValue: { color: "#FFFFFF", fontSize: 13, flex: 1, textAlign: "right" },

  textArea: {
    backgroundColor: "#0A0A14",
    borderWidth: 1,
    borderColor: "#2E2E44",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#FFFFFF",
    fontSize: 14,
    minHeight: 100,
    textAlignVertical: "top",
  },

  skillRow: { gap: 8, marginBottom: 8 },
  skillLabel: {
    color: "#A78BFA",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 2,
  },

  emptyNote: {
    color: "#8A8A9A",
    fontSize: 13,
    textAlign: "center",
    paddingVertical: 8,
  },
  hint: { color: "#8A8A9A", fontSize: 11, marginTop: 4 },

  logoutFullBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,107,107,0.1)",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,107,107,0.25)",
    marginTop: 8,
  },
  logoutFullText: { color: "#FF6B6B", fontSize: 15, fontWeight: "700" },
});

// chip styles for skills display
export const s2 = StyleSheet.create({
  chip: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(108,99,255,0.12)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.25)",
  },
  chipName: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
  chipLevel: { color: "#A78BFA", fontSize: 12 },
});