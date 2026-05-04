import { useAuth } from "@/context/AuthContext";
import { swipeStyle } from "@/stylesheets/Swipestyle";
import React from "react";
import {
    Text,
    View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Main screen

export function FreeMemberPage() {
    const { token, clearAuth } = useAuth();

    return (
        <SafeAreaProvider>
            <SafeAreaView style={swipeStyle.screen}>
                <View style={swipeStyle.deck}>
                    <Text style={{ textAlign: "center", color: "white", padding: 20 }}>To start matching, please go to the profile page and upgrade to be a paid member</Text>
                    <Text style={{ textAlign: "center", color: "white", padding: 20 }}>
                        Logout and log back in again after switching to the paid version of SyncUP
                    </Text>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
