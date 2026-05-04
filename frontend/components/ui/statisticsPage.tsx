import { StyledInput } from "@/components/ui/StyledInput";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { accountStyle } from "@/stylesheets/accountStyle";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    ScrollView,
    Text
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Tracked Statistics

export function StatisticsPage() {
    const { token, clearAuth } = useAuth();
    const [loading, setLoading] = useState(false);

    const params = useLocalSearchParams();
    const memberId = params.memberId;

    const [freeMembersCount, setFreeMembersCount] = useState(0);
    const [paidMembersCount, setPaidMembersCount] = useState(0);
    const [matchesShared, setMatchesShared] = useState(0);
    const [totalMatches, setTotalMatches] = useState(0);

    useEffect(() => {
        fetch(`${API_BASE}/stats`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        })
            .then(res => res.json())
            .then(data => {
                setFreeMembersCount(data.free?.count || 0);
                setPaidMembersCount(data.paid?.count || 0);
            })
            .catch(error => console.error(error));

        fetch(`${API_BASE}/getAllMatches`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        })
            .then(res => res.json())
            .then(data => {
                setMatchesShared(-1);
                setTotalMatches(data.length);
            })
            .catch(error => console.error(error));
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={accountStyle.container}>
                <KeyboardAvoidingView style={{ flex: 1 }}>
                    <ScrollView
                        contentContainerStyle={accountStyle.stepContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={accountStyle.subtitle}>
                            Tracked application statistics for product managers
                        </Text>

                        <Text style={accountStyle.nextBtnText}>
                            Number of Registered Free Members
                        </Text>
                        <StyledInput
                            placeholder="Number of Registered Free Members"
                            value={freeMembersCount.toString()}
                            editable={false}
                        />

                        <Text style={accountStyle.nextBtnText}>
                            Number of Registered Paid Members
                        </Text>
                        <StyledInput
                            placeholder="Number of Registered Paid Members"
                            value={paidMembersCount.toString()}
                            editable={false}
                        />

                        <Text style={accountStyle.nextBtnText}>
                            Total Number of Matches With Info Shared
                        </Text>
                        <StyledInput
                            placeholder="Total Number of Matches With Info Shared"
                            value={matchesShared.toString()}
                            editable={false}
                        />

                        <Text style={accountStyle.nextBtnText}>
                            Total Number of Matches to Date
                        </Text>
                        <StyledInput
                            placeholder="Total Number of Matches to Date"
                            value={totalMatches.toString()}
                            editable={false}
                        />
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
