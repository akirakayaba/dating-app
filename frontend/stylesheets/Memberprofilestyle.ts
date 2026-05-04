import { StyleSheet, Dimensions } from "react-native";

const { width: W } = Dimensions.get("window");

export const memberProfileStyle = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0F0F1A",
  },

  backBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtnText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontWeight: "600",
  },

  scroll: {
    paddingBottom: 40,
  },

  // ── Photo ──────────────────────────────────────────────────────────────────
  photoContainer: {
    width: W,
    height: W * 0.9,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  photoPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#12121E",
    alignItems: "center",
    justifyContent: "center",
  },
  photoInitial: {
    color: "#6C63FF",
    fontSize: 72,
    fontWeight: "700",
  },

  // ── Name block ─────────────────────────────────────────────────────────────
  nameBlock: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 4,
  },
  nickName: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "700",
  },
  fullName: {
    color: "#8A8A9A",
    fontSize: 15,
  },
  location: {
    color: "#8A8A9A",
    fontSize: 13,
    marginTop: 4,
  },

  // ── Divider ────────────────────────────────────────────────────────────────
  divider: {
    height: 1,
    backgroundColor: "#2E2E44",
    marginHorizontal: 24,
    marginVertical: 20,
  },

  // ── Section ────────────────────────────────────────────────────────────────
  section: {
    paddingHorizontal: 24,
    gap: 10,
  },
  sectionLabel: {
    color: "#6C63FF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  bio: {
    color: "#C0C0CC",
    fontSize: 14,
    lineHeight: 22,
  },

  // ── Chips ──────────────────────────────────────────────────────────────────
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: "#1C1C2E",
    borderWidth: 1,
    borderColor: "#2E2E44",
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipText: {
    color: "#C0C0CC",
    fontSize: 13,
  },

  // ── Actions ────────────────────────────────────────────────────────────────
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  passBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E2E44",
    backgroundColor: "#1C1C2E",
    alignItems: "center",
  },
  passBtnText: {
    color: "#8A8A9A",
    fontSize: 15,
    fontWeight: "600",
  },
  syncBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#6C63FF",
    alignItems: "center",
  },
  syncBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
