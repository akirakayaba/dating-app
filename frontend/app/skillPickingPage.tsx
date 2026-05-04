import { ProgressBar } from "@/components/ui/ProgressBar";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { StyledInput } from "@/components/ui/StyledInput";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { accountStyle } from "@/stylesheets/accountStyle";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Types

type Step = 1 | 2 | 3 | 4;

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

interface SkillsData {
  itRole1: string;
  skill1: string;
  skillLevel1: string;
  itRole2: string;
  skill2: string;
  skillLevel2: string;
  itRole3: string;
  skill3: string;
  skillLevel3: string;
}

interface PreferencesData {
  preferredRole: string;
  preferredCategory: string;
  minYearsExp: string;
  maxYearsExp: string;
  genderPref: string;
  maxDistanceKm: string;
}

const LEVELS = ["Intermediate", "Advanced", "Expert"];
const GENDER_PREFS = ["No preference", "Male", "Female", "Non-binary", "Other"];
const ROLE_CATEGORIES = [
  "Any",
  "Development",
  "Data",
  "Infrastructure",
  "Security",
];

// Shared step props

interface StepSharedProps {
  data: SkillsData;
  update: (k: keyof SkillsData, v: string) => void;
  roles: string[];
  skills: string[];
}

// Step 1

function Step1({
  data,
  update,
  onNext,
  roles,
  skills,
}: StepSharedProps & { onNext: () => void }) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Your IT Skills</Text>
      <Text style={accountStyle.subtitle}>
        These are used to find your best matches
      </Text>

      <SimpleDropdown
        label="IT Role"
        options={roles}
        value={data.itRole1}
        onChange={(val) => update("itRole1", val)}
      />

      <SimpleDropdown
        label="First Skill"
        options={skills}
        value={data.skill1}
        onChange={(val) => update("skill1", val)}
      />

      <SimpleDropdown
        label="Skill Level"
        options={LEVELS}
        value={data.skillLevel1}
        onChange={(val) => update("skillLevel1", val)}
      />

      <View style={accountStyle.navRow}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={accountStyle.nextBtn} onPress={onNext}>
          <Text style={accountStyle.nextBtnText}>Next →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 2

function Step2({
  data,
  update,
  onBack,
  onNext,
  roles,
  skills,
}: StepSharedProps & { onBack: () => void; onNext: () => void }) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Skill #2</Text>
      <Text style={accountStyle.subtitle}>
        More skills improve your match accuracy
      </Text>

      <SimpleDropdown
        label="IT Role"
        options={roles}
        value={data.itRole2}
        onChange={(val) => update("itRole2", val)}
      />

      <SimpleDropdown
        label="Second Skill"
        options={skills}
        value={data.skill2}
        onChange={(val) => update("skill2", val)}
      />

      <SimpleDropdown
        label="Skill Level"
        options={LEVELS}
        value={data.skillLevel2}
        onChange={(val) => update("skillLevel2", val)}
      />

      <View style={accountStyle.navRow}>
        <TouchableOpacity style={accountStyle.backBtn} onPress={onBack}>
          <Text style={accountStyle.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={accountStyle.nextBtn} onPress={onNext}>
          <Text style={accountStyle.nextBtnText}>Next →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 3

function Step3({
  data,
  update,
  onBack,
  onNext,
  roles,
  skills,
}: StepSharedProps & { onBack: () => void; onNext: () => void }) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Skill #3</Text>
      <Text style={accountStyle.subtitle}>
        One more skill to round out your profile
      </Text>

      <SimpleDropdown
        label="IT Role"
        options={roles}
        value={data.itRole3}
        onChange={(val) => update("itRole3", val)}
      />

      <SimpleDropdown
        label="Third Skill"
        options={skills}
        value={data.skill3}
        onChange={(val) => update("skill3", val)}
      />

      <SimpleDropdown
        label="Skill Level"
        options={LEVELS}
        value={data.skillLevel3}
        onChange={(val) => update("skillLevel3", val)}
      />

      <View style={accountStyle.navRow}>
        <TouchableOpacity style={accountStyle.backBtn} onPress={onBack}>
          <Text style={accountStyle.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={accountStyle.nextBtn} onPress={onNext}>
          <Text style={accountStyle.nextBtnText}>Next →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 4 – Preferences

function Step4({
  data,
  update,
  onBack,
  onSubmit,
  roles,
  loading,
}: {
  data: PreferencesData;
  update: (k: keyof PreferencesData, v: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  roles: string[];
  loading: boolean;
}) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Your Preferences</Text>
      <Text style={accountStyle.subtitle}>
        {"Tell us what you're looking for (all optional)"}
      </Text>

      <SimpleDropdown
        label="Preferred IT Role (optional)"
        options={["Any", ...roles]}
        value={data.preferredRole}
        onChange={(val) => update("preferredRole", val)}
      />

      <SimpleDropdown
        label="Preferred Category (optional)"
        options={ROLE_CATEGORIES}
        value={data.preferredCategory}
        onChange={(val) => update("preferredCategory", val)}
      />

      <SimpleDropdown
        label="Gender Preference"
        options={GENDER_PREFS}
        value={data.genderPref}
        onChange={(val) => update("genderPref", val)}
      />

      <StyledInput
        placeholder="Min Years Experience (e.g. 0)"
        keyboardType="numeric"
        value={data.minYearsExp}
        onChangeText={(v) => update("minYearsExp", v)}
      />

      <StyledInput
        placeholder="Max Years Experience (e.g. 30)"
        keyboardType="numeric"
        value={data.maxYearsExp}
        onChangeText={(v) => update("maxYearsExp", v)}
      />

      <StyledInput
        placeholder="Max Distance in km (e.g. 100)"
        keyboardType="numeric"
        value={data.maxDistanceKm}
        onChangeText={(v) => update("maxDistanceKm", v)}
      />

      <View style={accountStyle.navRow}>
        <TouchableOpacity style={accountStyle.backBtn} onPress={onBack}>
          <Text style={accountStyle.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={accountStyle.submitBtn}
          onPress={onSubmit}
          disabled={loading}
        >
          <Text style={accountStyle.submitBtnText}>
            {loading ? "Saving..." : "Finish Setup →"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Main component

export default function SkillPickingScreen() {
  const { token } = useAuth();
  useLocalSearchParams();

  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [allRoles, setAllRoles] = useState<ITRole[]>([]);
  const [allSkills, setAllSkills] = useState<Skill[]>([]);

  const [skillsData, setSkillsData] = useState<SkillsData>({
    itRole1: "",
    skill1: "",
    skillLevel1: "",
    itRole2: "",
    skill2: "",
    skillLevel2: "",
    itRole3: "",
    skill3: "",
    skillLevel3: "",
  });

  const [prefsData, setPrefsData] = useState<PreferencesData>({
    preferredRole: "Any",
    preferredCategory: "Any",
    genderPref: "No preference",
    minYearsExp: "",
    maxYearsExp: "",
    maxDistanceKm: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rolesRes, skillsRes] = await Promise.all([
          fetch(`${API_BASE}/roles`),
          fetch(`${API_BASE}/skills`),
        ]);
        setAllRoles(await rolesRes.json());
        setAllSkills(await skillsRes.json());
      } catch {
        Alert.alert("Warning", "Could not load roles/skills from server");
      }
    };
    fetchData();
  }, []);

  const updateSkill = (key: keyof SkillsData, value: string) =>
    setSkillsData((prev) => {
      const next = { ...prev, [key]: value };

      if (key === "skill1" || key === "skill2" || key === "skill3") {
        const otherSkillKeys: (keyof SkillsData)[] = [
          "skill1",
          "skill2",
          "skill3",
        ];

        otherSkillKeys.forEach((skillKey) => {
          if (skillKey !== key && next[skillKey] === value) {
            next[skillKey] = "";
            if (skillKey === "skill1") next.skillLevel1 = "";
            if (skillKey === "skill2") next.skillLevel2 = "";
            if (skillKey === "skill3") next.skillLevel3 = "";
          }
        });
      }

      return next;
    });

  const updatePref = (key: keyof PreferencesData, value: string) =>
    setPrefsData((prev) => ({ ...prev, [key]: value }));

  const getAvailableSkills = (currentSkill: keyof SkillsData) => {
    const selectedSkills = [
      skillsData.skill1,
      skillsData.skill2,
      skillsData.skill3,
    ].filter(Boolean);

    const currentValue = skillsData[currentSkill];

    return skillNames.filter(
      (skill) => skill === currentValue || !selectedSkills.includes(skill),
    );
  };

  const saveSkills = async () => {
    if (
      !skillsData.skill1.trim() ||
      !skillsData.skillLevel1.trim() ||
      !skillsData.skill2.trim() ||
      !skillsData.skillLevel2.trim() ||
      !skillsData.skill3.trim() ||
      !skillsData.skillLevel3.trim()
    ) {
      Alert.alert("Error", "Please fill in all skill fields");
      return false;
    }

    const picked = [skillsData.skill1, skillsData.skill2, skillsData.skill3];
    if (new Set(picked).size !== picked.length) {
      Alert.alert("Duplicate skill", "Please choose 3 different skills");
      return false;
    }

    const findSkillId = (name: string): number | null =>
      allSkills.find((s) => s.SkillName === name)?.SkillID ?? null;

    const id1 = findSkillId(skillsData.skill1);
    const id2 = findSkillId(skillsData.skill2);
    const id3 = findSkillId(skillsData.skill3);

    if (!id1 || !id2 || !id3) {
      throw new Error("Could not resolve one or more selected skills");
    }

    const response = await fetch(`${API_BASE}/mySkills`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        skills: [
          { skillId: id1, proficiencyLevel: skillsData.skillLevel1 },
          { skillId: id2, proficiencyLevel: skillsData.skillLevel2 },
          { skillId: id3, proficiencyLevel: skillsData.skillLevel3 },
        ],
      }),
    });

    if (!response.ok) {
      const msg = await response.text();
      throw new Error(msg || "Failed to save skills");
    }

    return true;
  };

  const savePreferences = async () => {
    // Resolve preferred role ID
    const matchedRole = allRoles.find(
      (r) => r.RoleName === prefsData.preferredRole,
    );

    const body: Record<string, unknown> = {
      preferredRoleId: matchedRole?.RoleID ?? null,
      preferredCategory:
        prefsData.preferredCategory === "Any"
          ? null
          : prefsData.preferredCategory,
      genderPref:
        prefsData.genderPref === "No preference" ? null : prefsData.genderPref,
      minYearsExp: prefsData.minYearsExp
        ? parseInt(prefsData.minYearsExp, 10)
        : 0,
      maxYearsExp: prefsData.maxYearsExp
        ? parseInt(prefsData.maxYearsExp, 10)
        : 30,
      maxDistanceKm: prefsData.maxDistanceKm
        ? parseInt(prefsData.maxDistanceKm, 10)
        : 100,
    };

    const response = await fetch(`${API_BASE}/preferences`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const msg = await response.text();
      throw new Error(msg || "Failed to save preferences");
    }

    return true;
  };

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);

    try {
      await saveSkills();
      await savePreferences();

      router.replace("/swipePage");
    } catch (error: any) {
      Alert.alert("Error", error.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const roleNames = allRoles.map((r) => r.RoleName);
  const skillNames = allSkills.map((s) => s.SkillName);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={accountStyle.container}>
        <KeyboardAvoidingView style={{ flex: 1 }}>
          <ProgressBar step={step} totalSteps={4} />

          {step === 1 && (
            <Step1
              data={skillsData}
              update={updateSkill}
              onNext={() => setStep(2)}
              roles={roleNames}
              skills={getAvailableSkills("skill1")}
            />
          )}

          {step === 2 && (
            <Step2
              data={skillsData}
              update={updateSkill}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
              roles={roleNames}
              skills={getAvailableSkills("skill2")}
            />
          )}

          {step === 3 && (
            <Step3
              data={skillsData}
              update={updateSkill}
              onBack={() => setStep(2)}
              onNext={() => setStep(4)}
              roles={roleNames}
              skills={getAvailableSkills("skill3")}
            />
          )}

          {step === 4 && (
            <Step4
              data={prefsData}
              update={updatePref}
              onBack={() => setStep(3)}
              onSubmit={handleSubmit}
              roles={roleNames}
              loading={loading}
            />
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
