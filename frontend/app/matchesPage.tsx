import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { styles } from "@/stylesheets/matchesPageStyle";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

interface Match {
  MemberID: number;
  FirstName: string;
  NickName: string;
  City: string;
  RoleName: string;
  MatchedAt: string;
}

function MatchCard({ match }: { match: Match }) {
  const initial = match.NickName?.[0]?.toUpperCase() ?? "?";
  const matchedDate = new Date(match.MatchedAt).toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const goToProfile = () => {
    router.push({
      pathname: "/memberProfilePage",
      params: {
        memberId: match.MemberID.toString(),
        nickName: match.NickName,
        firstName: match.FirstName,
        lastName: "",
        city: match.City,
        province: "",
        description: "",
        photoUri: "",
        skills: JSON.stringify([{ skillName: match.RoleName }]),
      },
    });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={goToProfile}
      activeOpacity={0.85}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.nickname}>{match.NickName}</Text>
        <Text style={styles.role}>{match.RoleName}</Text>
        <Text style={styles.city}>{match.City}</Text>
      </View>
      <View style={styles.right}>
        <View style={styles.matchBadge}>
          <Text style={styles.matchBadgeText}>💗 Synced</Text>
        </View>
        <Text style={styles.matchDate}>{matchedDate}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function MatchesPage() {
  const { token } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadMatches = useCallback(
    async (isRefresh = false) => {
      if (!token) {
        router.replace("/accountSetupOrLoginPage");
        return;
      }
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      try {
        const res = await fetch(`${API_BASE}/matches`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401 || res.status === 403) {
          router.replace("/accountSetupOrLoginPage");
          return;
        }
        if (!res.ok) throw new Error("Failed to load matches");
        const data: Match[] = await res.json();
        setMatches(data);
      } catch {
        // Fail silently — empty state shown
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token],
  );

  // Reload whenever this tab is focused
  useFocusEffect(
    useCallback(() => {
      loadMatches();
    }, [loadMatches]),
  );

  if (loading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.screen}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.iconBtn}
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>Your Matches</Text>
              <Text style={styles.headerSub}>Mutual connections</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/myProfilePage")}
              style={styles.iconBtn}
            >
              <Ionicons
                name="person-circle-outline"
                size={24}
                color="#6C63FF"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#6C63FF" />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.iconBtn}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Your Matches</Text>
            <Text style={styles.headerSub}>
              {matches.length} mutual connection
              {matches.length !== 1 ? "s" : ""}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/myProfilePage")}
            style={styles.iconBtn}
          >
            <Ionicons name="person-circle-outline" size={24} color="#6C63FF" />
          </TouchableOpacity>
        </View>

        {matches.length === 0 ? (
          <View style={styles.center}>
            <Text style={styles.emptyEmoji}>💫</Text>
            <Text style={styles.emptyTitle}>No matches yet</Text>
            <Text style={styles.emptySubtitle}>
              Keep swiping — your matches will appear here when someone syncs
              back with you.
            </Text>
          </View>
        ) : (
          <FlatList
            data={matches}
            keyExtractor={(item) => item.MemberID.toString()}
            renderItem={({ item }) => <MatchCard match={item} />}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => loadMatches(true)}
                tintColor="#6C63FF"
              />
            }
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}