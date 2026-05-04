import { Dimensions, StyleSheet } from "react-native";

const { width: W, height: H } = Dimensions.get("window");

export const swipeStyle = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0F0F1A",
  },

  stableMatchBanner: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(108, 99, 255, 0.9)",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 10,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },
  headerSub: {
    color: "#8A8A9A",
    fontSize: 13,
    marginTop: 2,
  },

  deck: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  cardContainer: {
    position: "absolute",
    width: W - 40,
    height: H * 0.6,
    borderRadius: 16,
    backgroundColor: "#1C1C2E",
    borderWidth: 1,
    borderColor: "#2E2E44",
    overflow: "hidden",
  },
  cardBehind: {
    transform: [{ scale: 0.95 }, { translateY: 12 }],
    opacity: 0.6,
  },

  card: {
    flex: 1,
  },

  photoContainer: {
    height: "52%",
    width: "100%",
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
    fontSize: 52,
    fontWeight: "700",
  },

  info: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  name: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  location: {
    color: "#8A8A9A",
    fontSize: 13,
  },
  bio: {
    color: "#C0C0CC",
    fontSize: 13,
    lineHeight: 19,
  },

  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    backgroundColor: "#12121E",
    borderWidth: 1,
    borderColor: "#2E2E44",
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: {
    color: "#8A8A9A",
    fontSize: 12,
  },

  stampLike: {
    position: "absolute",
    top: 24,
    left: 20,
    borderWidth: 2,
    borderColor: "#6C63FF",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "-12deg" }],
    zIndex: 10,
  },
  stampPass: {
    position: "absolute",
    top: 24,
    right: 20,
    borderWidth: 2,
    borderColor: "#FF4D6D",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "12deg" }],
    zIndex: 10,
  },
  stampTextLike: {
    color: "#6C63FF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },
  stampTextPass: {
    color: "#FF4D6D",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 28,
    paddingTop: 16,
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

  viewProfileBtn: {
    marginTop: 4,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#2E2E44",
    alignItems: "center",
  },
  viewProfileText: {
    color: "#8A8A9A",
    fontSize: 13,
    fontWeight: "600",
  },

  emptyState: {
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: "#8A8A9A",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
});
