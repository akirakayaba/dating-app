import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { memberProfileStyle as s } from "@/stylesheets/Memberprofilestyle";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function MemberProfilePage() {
  const { token } = useAuth();
  const params = useLocalSearchParams();
  const [swiping, setSwiping] = useState(false);

  const nickName = params.nickName as string;
  const firstName = params.firstName as string;
  const lastName = params.lastName as string;
  const city = params.city as string;
  const province = params.province as string;
  const description = params.description as string;
  const photoUri = params.photoUri as string | undefined;
  const skillsRaw = params.skills as string;
  const memberId = params.memberId as string | undefined;

  const skills: { skillName: string }[] = skillsRaw
    ? JSON.parse(skillsRaw)
    : [];

  const recordSwipe = async (action: "like" | "pass") => {
    if (!memberId) {
      router.back();
      return;
    }
    setSwiping(true);
    try {
      const res = await fetch(`${API_BASE}/swipe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ targetId: parseInt(memberId, 10), action }),
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Swipe failed");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message ?? "Could not record swipe");
    } finally {
      setSwiping(false);
      router.back();
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        {/* Back button */}
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backBtnText}>← Back</Text>
        </TouchableOpacity>

        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Photo */}
          <View style={s.photoContainer}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={s.photo} />
            ) : (
              <View style={s.photoPlaceholder}>
                <Text style={s.photoInitial}>
                  {nickName?.[0]?.toUpperCase() ?? "?"}
                </Text>
              </View>
            )}
          </View>

          {/* Name block */}
          <View style={s.nameBlock}>
            <Text style={s.nickName}>{nickName}</Text>
            <Text style={s.fullName}>
              {firstName} {lastName}
            </Text>
            <Text style={s.location}>
              📍 {city}, {province}
            </Text>
          </View>

          <View style={s.divider} />

          {/* About */}
          <View style={s.section}>
            <Text style={s.sectionLabel}>About</Text>
            <Text style={s.bio}>{description}</Text>
          </View>

          <View style={s.divider} />

          {/* Skills */}
          {skills.length > 0 && (
            <View style={s.section}>
              <Text style={s.sectionLabel}>IT Skills</Text>
              <View style={s.chipsWrap}>
                {skills.map((skill, i) => (
                  <View key={i} style={s.chip}>
                    <Text style={s.chipText}>{skill.skillName}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={s.divider} />

          {/* Actions */}
          <View style={s.actions}>
            {swiping ? (
              <ActivityIndicator color="#6C63FF" />
            ) : (
              <>
                <TouchableOpacity
                  style={s.passBtn}
                  onPress={() => recordSwipe("pass")}
                  activeOpacity={0.8}
                >
                  <Text style={s.passBtnText}>Pass</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={s.syncBtn}
                  onPress={() => recordSwipe("like")}
                  activeOpacity={0.8}
                >
                  <Text style={s.syncBtnText}>Sync</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
