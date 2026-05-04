import { InfoRow } from "@/components/ui/InfoRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { StyledInput } from "@/components/ui/StyledInput";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { s, s2 } from "@/stylesheets/profilePagesStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// ──────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────

interface ITRole {
  RoleID: number;
  RoleName: string;
  RoleCategory: string;
}

interface Skill {
  SkillID: number;
  SkillName: string;
  Category: string;
}

interface ProfileFields {
  FirstName: string;
  LastName: string;
  NickName: string;
  Gender: string;
  Salutation: string;
  City: string;
  Province: string;
  Country: string;
  Description: string;
  YearsExp: string;
  MemberType: string;
  RoleID: number | null;
  RoleName: string;
  MemberProfileID: number | null;
}

interface SkillEntry {
  skillName: string;
  skillId: number | null;
  proficiencyLevel: string;
}

interface PrefsFields {
  preferredRole: string;
  preferredCategory: string;
  genderPref: string;
  minYearsExp: string;
  maxYearsExp: string;
  maxDistanceKm: string;
}

// ──────────────────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────────────────

const GENDERS = ["Male", "Female", "Non-binary", "Other", "Prefer not to say"];
const SALUTATIONS = ["Mr.", "Ms.", "Mrs.", "Mx.", "Dr.", "Prof."];
const MEMBER_TYPES = ["Free", "Paid"];
const LEVELS = ["Intermediate", "Advanced", "Expert"];
const GENDER_PREFS = ["No preference", "Male", "Female", "Non-binary", "Other"];
const ROLE_CATEGORIES = [
  "Any",
  "Development",
  "Data",
  "Infrastructure",
  "Security",
];

// ──────────────────────────────────────────────────────────
// Main Screen
// ──────────────────────────────────────────────────────────

export default function MyProfilePage() {
  const { token, memberId, clearAuth } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Which sections are in edit mode
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingSkills, setEditingSkills] = useState(false);
  const [editingPrefs, setEditingPrefs] = useState(false);

  const [allRoles, setAllRoles] = useState<ITRole[]>([]);
  const [allSkills, setAllSkills] = useState<Skill[]>([]);

  const [profile, setProfile] = useState<ProfileFields>({
    FirstName: "",
    LastName: "",
    NickName: "",
    Gender: "",
    Salutation: "",
    City: "",
    Province: "",
    Country: "",
    Description: "",
    YearsExp: "",
    MemberType: "Free",
    RoleID: null,
    RoleName: "",
    MemberProfileID: null,
  });
  /*todo create get function for both skills and preffrence to show default values for theese fields */
  const [skills, setSkills] = useState<SkillEntry[]>([
    { skillName: "", skillId: null, proficiencyLevel: "" },
    { skillName: "", skillId: null, proficiencyLevel: "" },
    { skillName: "", skillId: null, proficiencyLevel: "" },
  ]);

  const [prefs, setPrefs] = useState<PrefsFields>({
    preferredRole: "Any",
    preferredCategory: "Any",
    genderPref: "No preference",
    minYearsExp: "",
    maxYearsExp: "",
    maxDistanceKm: "",
  });

  // ── Load reference data + profile ──────────────────────

  const loadData = useCallback(async () => {
    if (!token || !memberId) return;
    setLoading(true);
    try {
      const [rolesRes, allSkillsRes, profileRes, prefsRes, skillsRes] = await Promise.all([
        fetch(`${API_BASE}/roles`),
        fetch(`${API_BASE}/skills`),
        fetch(`${API_BASE}/getProfile/${memberId}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/getPreference/${memberId}`),
        fetch(`${API_BASE}/getSkill/${memberId}`),
      ]);

      const rolesData: ITRole[] = await rolesRes.json();
      const skillsData: Skill[] = await allSkillsRes.json();

      setAllRoles(rolesData);
      setAllSkills(skillsData);

      if (profileRes.ok) {
        const raw = await profileRes.json();
        // API returns [[{...}]] or [{...}]
        const p = Array.isArray(raw[0]) ? raw[0][0] : raw[0];
        if (p) {
          const matchedRole = rolesData.find((r) => r.RoleID === p.RoleID);
          setProfile({
            FirstName: p.FirstName ?? "",
            LastName: p.LastName ?? "",
            NickName: p.NickName ?? "",
            Gender: p.Gender ?? "",
            Salutation: p.Salutation ?? "",
            City: p.City ?? "",
            Province: p.Province ?? "",
            Country: p.Country ?? "",
            Description: p.Description ?? "",
            YearsExp: p.YearsExp?.toString() ?? "",
            MemberType: p.MemberType ?? "Free",
            RoleID: p.RoleID ?? null,
            RoleName: matchedRole?.RoleName ?? "",
            MemberProfileID: p.MemberProfileID ?? null,
          });
        }
      }

      if (prefsRes.ok) {
        const prefsData = await prefsRes.json();

        const p = Array.isArray(prefsData) ? prefsData[0] : prefsData;

        if (p) {
          const matchedRole = allRoles.find((r) => r.RoleID === p.PreferredRoleID);

          setPrefs({
            preferredRole: matchedRole ? matchedRole.RoleName : "Any",
            preferredCategory: p.PreferredCategory ?? "Any",
            genderPref: p.GenderPref ?? "No preference",
            minYearsExp: p.MinYearsExp?.toString() ?? "0",
            maxYearsExp: p.MaxYearsExp?.toString() ?? "100",
            maxDistanceKm: p.MaxDistanceKm?.toString() ?? "100",
          });
        }
      }

      if (skillsRes.ok) {
        const raw = await skillsRes.json();

        const s = Array.isArray(raw) ? raw : (Array.isArray(raw[0]) ? raw[0] : [raw]);

        const mappedSkills = s.map((item: any) => {
          const skillLookup = skillsData.find((s) => s.SkillID === item.SkillID);

          return {
            skillId: item.SkillID,
            skillName: skillLookup ? skillLookup.SkillName : "",
            proficiencyLevel: item.ProficiencyLevel ?? "",
          };
        });

        const userSkills = [...mappedSkills];

        while (userSkills.length < 3) {
          userSkills.push({ skillName: "", skillId: null, proficiencyLevel: "" });
        }

        setSkills(userSkills.slice(0, 3));
      }
    }
    catch {
      // fail gracefully
    }
    finally {
      setLoading(false);
    }
  }, [token, memberId]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData]),
  );

  // ── Helpers ────────────────────────────────────────────

  const updateProfile = (key: keyof ProfileFields, val: string) =>
    setProfile((p) => ({ ...p, [key]: val }));

  const updateSkill = (idx: number, key: keyof SkillEntry, val: string) =>
    setSkills((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [key]: val };
      if (key === "skillName") {
        const found = allSkills.find((s) => s.SkillName === val);
        next[idx].skillId = found?.SkillID ?? null;
      }
      return next;
    });

  const updatePref = (key: keyof PrefsFields, val: string) =>
    setPrefs((p) => ({ ...p, [key]: val }));

  const getAvailableSkills = (idx: number) => {
    const selected = skills.map((s) => s.skillName).filter(Boolean);
    const current = skills[idx].skillName;
    return allSkills
      .map((s) => s.SkillName)
      .filter((n) => n === current || !selected.includes(n));
  };

  // ── Save Profile ───────────────────────────────────────

  const saveProfile = async () => {
    if (!profile.MemberProfileID) {
      Alert.alert(
        "Error",
        "Profile ID not found — try logging out and back in.",
      );
      return;
    }
    setSaving(true);
    try {
      const matchedRole = allRoles.find((r) => r.RoleName === profile.RoleName);
      const res = await fetch(
        `${API_BASE}/updateProfile/${profile.MemberProfileID}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            FirstName: profile.FirstName.trim(),
            LastName: profile.LastName.trim(),
            NickName: profile.NickName.trim(),
            Gender: profile.Gender,
            Salutation: profile.Salutation,
            City: profile.City.trim(),
            Province: profile.Province.trim(),
            Country: profile.Country.trim(),
            Description: profile.Description.trim(),
            YearsExp: profile.YearsExp ? parseInt(profile.YearsExp, 10) : null,
            MemberType: profile.MemberType,
            RoleID: matchedRole?.RoleID ?? profile.RoleID ?? null,
          }),
        },
      );
      if (!res.ok)
        throw new Error(await res.text());

      Alert.alert("Saved", "Profile updated successfully. Some changes require you to logout and log back in to come into effect.");

      setEditingProfile(false);
    }
    catch (e: any) {
      Alert.alert("Error", e.message ?? "Could not save profile");
    }
    finally {
      setSaving(false);
    }
  };

  // ── Save Skills ────────────────────────────────────────

  const saveSkills = async () => {
    const filled = skills.filter((s) => s.skillName && s.proficiencyLevel);
    if (filled.length < 1) {
      Alert.alert("Error", "Please add at least one skill.");
      return;
    }
    const unresolved = filled.filter((s) => !s.skillId);
    if (unresolved.length > 0) {
      Alert.alert("Error", "One or more skills could not be resolved.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/mySkills`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          skills: filled.map((s) => ({
            skillId: s.skillId,
            proficiencyLevel: s.proficiencyLevel,
          })),
        }),
      });

      if (!res.ok)
        throw new Error(await res.text());

      Alert.alert("Saved", "Skills updated successfully.");
      setEditingSkills(false);
    }
    catch (e: any) {
      Alert.alert("Error", e.message ?? "Could not save skills");
    }
    finally {
      setSaving(false);
    }
  };

  // ── Save Preferences ───────────────────────────────────

  const savePrefs = async () => {
    setSaving(true);
    try {
      const matchedRole = allRoles.find(
        (r) => r.RoleName === prefs.preferredRole,
      );
      const res = await fetch(`${API_BASE}/preferences`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          preferredRoleId: matchedRole?.RoleID ?? null,
          preferredCategory:
            prefs.preferredCategory === "Any" ? null : prefs.preferredCategory,
          genderPref:
            prefs.genderPref === "No preference" ? null : prefs.genderPref,
          minYearsExp: prefs.minYearsExp ? parseInt(prefs.minYearsExp, 10) : 0,
          maxYearsExp: prefs.maxYearsExp ? parseInt(prefs.maxYearsExp, 10) : 30,
          maxDistanceKm: prefs.maxDistanceKm
            ? parseInt(prefs.maxDistanceKm, 10)
            : 100,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      Alert.alert(
        "Saved",
        "Preferences updated. They take effect on the next nightly run.",
      );
      setEditingPrefs(false);
    }
    catch (e: any) {
      Alert.alert("Error", e.message ?? "Could not save preferences");
    }
    finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => {
          clearAuth();
          router.replace("/accountSetupOrLoginPage");
        },
      },
    ]);
  };

  // ── Render ─────────────────────────────────────────────

  if (loading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={s.screen}>
          <View style={s.center}>
            <ActivityIndicator size="large" color="#6C63FF" />
            <Text style={s.loadingText}>Loading your profile…</Text>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  const roleNames = allRoles.map((r) => r.RoleName);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View>
            <Text style={s.headerTitle}>My Profile</Text>
            <Text style={s.headerSub}>Manage your account</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={s.logoutBtn}>
            <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={s.scroll}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Avatar */}
            <View style={s.avatarSection}>
              <View style={s.avatar}>
                <Text style={s.avatarText}>
                  {profile.NickName?.[0]?.toUpperCase() ?? "?"}
                </Text>
              </View>
              <Text style={s.avatarName}>
                {profile.NickName || "Your Profile"}
              </Text>
              <View style={s.memberTypeBadge}>
                <Text style={s.memberTypeText}>
                  {profile.MemberType} Member
                </Text>
              </View>
            </View>

            {/* ── Personal Info ─────────────────────────────── */}
            <View style={s.card}>
              <SectionHeader
                title="Personal Info"
                editing={editingProfile}
                onEdit={() => {
                  if (editingProfile) saveProfile();
                  else setEditingProfile(true);
                }}
              />

              {editingProfile ? (
                <>
                  <StyledInput
                    placeholder="First Name"
                    value={profile.FirstName}
                    onChangeText={(v) => updateProfile("FirstName", v)}
                  />
                  <StyledInput
                    placeholder="Last Name"
                    value={profile.LastName}
                    onChangeText={(v) => updateProfile("LastName", v)}
                  />
                  <StyledInput
                    placeholder="Nick Name"
                    value={profile.NickName}
                    onChangeText={(v) => updateProfile("NickName", v)}
                  />
                  <SimpleDropdown
                    label="Gender"
                    options={GENDERS}
                    value={profile.Gender}
                    onChange={(v) => updateProfile("Gender", v)}
                  />
                  <SimpleDropdown
                    label="Salutation"
                    options={SALUTATIONS}
                    value={profile.Salutation}
                    onChange={(v) => updateProfile("Salutation", v)}
                  />
                  <StyledInput
                    placeholder="City"
                    value={profile.City}
                    onChangeText={(v) => updateProfile("City", v)}
                  />
                  <StyledInput
                    placeholder="Province / State"
                    value={profile.Province}
                    onChangeText={(v) => updateProfile("Province", v)}
                  />
                  <StyledInput
                    placeholder="Country"
                    value={profile.Country}
                    onChangeText={(v) => updateProfile("Country", v)}
                  />
                  <SimpleDropdown
                    label="Primary IT Role"
                    options={roleNames}
                    value={profile.RoleName}
                    onChange={(v) => updateProfile("RoleName", v)}
                  />
                  <StyledInput
                    placeholder="Years of Experience"
                    keyboardType="numeric"
                    value={profile.YearsExp}
                    onChangeText={(v) => updateProfile("YearsExp", v)}
                  />
                  <TextInput
                    style={s.textArea}
                    placeholder="About me…"
                    placeholderTextColor="#8A8A9A"
                    multiline
                    numberOfLines={4}
                    value={profile.Description}
                    onChangeText={(v) => updateProfile("Description", v)}
                  />
                  <SimpleDropdown
                    label="Member Type"
                    options={MEMBER_TYPES}
                    value={profile.MemberType}
                    onChange={(v) => updateProfile("MemberType", v)}
                  />
                  {saving && (
                    <ActivityIndicator
                      color="#6C63FF"
                      style={{ marginTop: 8 }}
                    />
                  )}
                </>
              ) : (
                <>
                  <InfoRow
                    label="Name"
                    value={`${profile.FirstName} ${profile.LastName}`}
                  />
                  <InfoRow label="Nickname" value={profile.NickName} />
                  <InfoRow label="Gender" value={profile.Gender} />
                  <InfoRow
                    label="Location"
                    value={`${profile.City}, ${profile.Province}, ${profile.Country}`}
                  />
                  <InfoRow label="Role" value={profile.RoleName || "Not set"} />
                  <InfoRow
                    label="Experience"
                    value={
                      profile.YearsExp ? `${profile.YearsExp} years` : "Not set"
                    }
                  />
                  <InfoRow
                    label="About"
                    value={profile.Description || "No description yet"}
                    multiline
                  />
                </>
              )}
            </View>

            {/* ── Skills ────────────────────────────────────── */}
            <View style={s.card}>
              <SectionHeader
                title="IT Skills"
                editing={editingSkills}
                onEdit={() => {
                  if (editingSkills) saveSkills();
                  else setEditingSkills(true);
                }}
              />

              {editingSkills ? (
                <>
                  {skills.map((skill, idx) => (
                    <View key={idx} style={s.skillRow}>
                      <Text style={s.skillLabel}>Skill {idx + 1}</Text>
                      <SimpleDropdown
                        label="Skill"
                        options={getAvailableSkills(idx)}
                        value={skill.skillName}
                        onChange={(v) => updateSkill(idx, "skillName", v)}
                      />
                      <SimpleDropdown
                        label="Level"
                        options={LEVELS}
                        value={skill.proficiencyLevel}
                        onChange={(v) =>
                          updateSkill(idx, "proficiencyLevel", v)
                        }
                      />
                    </View>
                  ))}
                  {saving && (
                    <ActivityIndicator
                      color="#6C63FF"
                      style={{ marginTop: 8 }}
                    />
                  )}
                </>
              ) : (
                <>
                  {skills.every((s) => !s.skillName) ? (
                    <Text style={s.emptyNote}>
                      No skills set yet. Tap Edit to add them.
                    </Text>
                  ) : (
                    skills
                      .filter((s) => s.skillName)
                      .map((s, i) => (
                        <View key={i} style={s2.chip}>
                          <Text style={s2.chipName}>{s.skillName}</Text>
                          {s.proficiencyLevel ? (
                            <Text style={s2.chipLevel}>
                              {s.proficiencyLevel}
                            </Text>
                          ) : null}
                        </View>
                      ))
                  )}
                  <Text style={s.hint}>
                    ℹ️ Skills affect your matches on the next nightly run.
                  </Text>
                </>
              )}
            </View>

            {/* ── Preferences ───────────────────────────────── */}
            <View style={s.card}>
              <SectionHeader
                title="Match Preferences"
                editing={editingPrefs}
                onEdit={() => {
                  if (editingPrefs) savePrefs();
                  else setEditingPrefs(true);
                }}
              />

              {editingPrefs ? (
                <>
                  <SimpleDropdown
                    label="Preferred IT Role"
                    options={["Any", ...roleNames]}
                    value={prefs.preferredRole}
                    onChange={(v) => updatePref("preferredRole", v)}
                  />
                  <SimpleDropdown
                    label="Preferred Category"
                    options={ROLE_CATEGORIES}
                    value={prefs.preferredCategory}
                    onChange={(v) => updatePref("preferredCategory", v)}
                  />
                  <SimpleDropdown
                    label="Gender Preference"
                    options={GENDER_PREFS}
                    value={prefs.genderPref}
                    onChange={(v) => updatePref("genderPref", v)}
                  />
                  <StyledInput
                    placeholder="Min Years Experience"
                    keyboardType="numeric"
                    value={prefs.minYearsExp}
                    onChangeText={(v) => updatePref("minYearsExp", v)}
                  />
                  <StyledInput
                    placeholder="Max Years Experience"
                    keyboardType="numeric"
                    value={prefs.maxYearsExp}
                    onChangeText={(v) => updatePref("maxYearsExp", v)}
                  />
                  <StyledInput
                    placeholder="Max Distance (km)"
                    keyboardType="numeric"
                    value={prefs.maxDistanceKm}
                    onChangeText={(v) => updatePref("maxDistanceKm", v)}
                  />
                  {saving && (
                    <ActivityIndicator
                      color="#6C63FF"
                      style={{ marginTop: 8 }}
                    />
                  )}
                </>
              ) : (
                <>
                  <InfoRow
                    label="Preferred Role"
                    value={prefs.preferredRole || "Any"}
                  />
                  <InfoRow
                    label="Category"
                    value={prefs.preferredCategory || "Any"}
                  />
                  <InfoRow
                    label="Gender Pref."
                    value={prefs.genderPref || "No preference"}
                  />
                  <InfoRow
                    label="Experience Range"
                    value={
                      prefs.minYearsExp || prefs.maxYearsExp
                        ? `${prefs.minYearsExp || "0"} – ${prefs.maxYearsExp || "30"} yrs`
                        : "Not set"
                    }
                  />
                  <InfoRow
                    label="Max Distance"
                    value={
                      prefs.maxDistanceKm
                        ? `${prefs.maxDistanceKm} km`
                        : "Not set"
                    }
                  />
                  <Text style={s.hint}>
                    ℹ️ Changes take effect on the next nightly matching run.
                  </Text>
                </>
              )}
            </View>

            {/* ── Danger Zone ───────────────────────────────── */}
            <TouchableOpacity style={s.logoutFullBtn} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
              <Text style={s.logoutFullText}>Log Out</Text>
            </TouchableOpacity>

            <View style={{ height: 40 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}