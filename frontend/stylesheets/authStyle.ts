import { StyleSheet } from "react-native";

export const authStyle = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0F0F1A",
    },
    flex: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 40,
    },
    inner: {
        width: "100%",
        paddingHorizontal: 28,
        gap: 14,
    },
    logoBox: {
        alignSelf: "center",
        width: 160,
        height: 160,
        borderRadius: 24,
        backgroundColor: "#1C1C2E",
        borderWidth: 1,
        borderColor: "#6C63FF",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 32,
    },
    logoImage: {
        width: 120,
        height: 120,
        borderRadius: 24,
    },
    input: {
        backgroundColor: "#1C1C2E",
        borderWidth: 1,
        borderColor: "#2E2E44",
        borderRadius: 12,
        paddingHorizontal: 18,
        paddingVertical: 16,
        color: "#FFFFFF",
        fontSize: 15,
    },
    switcherContainer: {
        flexDirection: "row",
        backgroundColor: "#1C1C2E",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#2E2E44",
        overflow: "hidden",
    },
    switcherBtn: {
        flex: 1,
        paddingVertical: 14,
        alignItems: "center",
    },
    switcherActive: {
        backgroundColor: "#6C63FF",
    },
    switcherText: {
        color: "#8A8A9A",
        fontSize: 15,
        fontWeight: "600",
    },
    switcherTextActive: {
        color: "#FFFFFF",
    },
    submitBtn: {
        backgroundColor: "#6C63FF",
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: "center",
        marginTop: 4,
    },
    submitText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
    titleText: {
        color: "#FFFFFF",
        fontSize: 32,
        fontWeight: "700",
        textAlign: "center",
    },
});
