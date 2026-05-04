import { ProgressBar } from "@/components/ui/ProgressBar";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { StyledInput } from "@/components/ui/StyledInput";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { accountStyle } from "@/stylesheets/accountStyle";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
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

interface ProfileData {
  // Step 1
  firstName: string;
  lastName: string;
  nickName: string;
  gender: string;
  salutation: string;
  roleName: string;
  yearsExp: string;

  // Step 2
  country: string;
  province: string;
  city: string;
  latitude: number | null;
  longitude: number | null;

  // Step 3
  photoUri: string;
  photoBase64: string;
  description: string;

  // Step 4
  memberType: string;
}

// Dropdown options

const GENDERS = ["Male", "Female", "Non-binary", "Other", "Prefer not to say"];
const SALUTATIONS = ["Mr.", "Ms.", "Mrs.", "Mx.", "Dr.", "Prof."];
const MEMBER_TYPE = ["Free", "Paid", "Product Manager"];

// Step 1 – Personal info + primary role

function Step1({
  data,
  update,
  onNext,
  roles,
}: {
  data: ProfileData;
  update: (k: keyof ProfileData, v: string) => void;
  onNext: () => void;
  roles: string[];
}) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Create Your Profile</Text>
      <Text style={accountStyle.subtitle}>Tell us a little about yourself</Text>

      <StyledInput
        placeholder="First Name"
        value={data.firstName}
        onChangeText={(val) => update("firstName", val)}
      />

      <StyledInput
        placeholder="Last Name"
        value={data.lastName}
        onChangeText={(val) => update("lastName", val)}
      />

      <StyledInput
        placeholder="Nick Name"
        value={data.nickName}
        onChangeText={(val) => update("nickName", val)}
      />

      <SimpleDropdown
        label="Gender"
        options={GENDERS}
        value={data.gender}
        onChange={(val) => update("gender", val)}
      />

      <SimpleDropdown
        label="Salutation"
        options={SALUTATIONS}
        value={data.salutation}
        onChange={(val) => update("salutation", val)}
      />

      <SimpleDropdown
        label="Primary IT Role"
        options={roles}
        value={data.roleName}
        onChange={(val) => update("roleName", val)}
      />

      <StyledInput
        placeholder="Years of Experience"
        keyboardType="numeric"
        value={data.yearsExp}
        onChangeText={(val) => update("yearsExp", val)}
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

// Step 2 – Auto-detected location

function Step2({
  data,
  update,
  onBack,
  onNext,
}: {
  data: ProfileData;
  update: (k: keyof ProfileData, v: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Your Location</Text>
      <Text style={accountStyle.subtitle}>
        Detected automatically — edit if needed
      </Text>

      <StyledInput
        placeholder="Country"
        value={data.country}
        onChangeText={(v) => update("country", v)}
      />

      <StyledInput
        placeholder="Province / State"
        value={data.province}
        onChangeText={(v) => update("province", v)}
      />

      <StyledInput
        placeholder="City"
        value={data.city}
        onChangeText={(v) => update("city", v)}
      />

      {data.latitude !== null && (
        <Text
          style={{
            color: "#8A8A9A",
            fontSize: 12,
            marginTop: 4,
            marginLeft: 4,
          }}
        >
          📍 GPS: {data.latitude?.toFixed(4)}, {data.longitude?.toFixed(4)}
        </Text>
      )}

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

// Step 3 – Photo + bio

function Step3({
  data,
  update,
  onBack,
  onNext,
}: {
  data: ProfileData;
  update: (k: keyof ProfileData, v: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Allow photo library access to upload a photo.",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled && result.assets[0]) {
      update("photoUri", result.assets[0].uri);
      update("photoBase64", result.assets[0].base64 ?? "");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Almost Done!</Text>
      <Text style={accountStyle.subtitle}>Add a photo and description</Text>

      <TouchableOpacity style={accountStyle.photoBox} onPress={pickImage}>
        {data.photoUri ? (
          <Image
            source={{ uri: data.photoUri }}
            style={accountStyle.photoPreview}
          />
        ) : (
          <View style={accountStyle.photoPlaceholder}>
            <Text style={accountStyle.photoIcon}>📷</Text>
            <Text style={accountStyle.photoLabel}>Tap to upload photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={accountStyle.textArea}
        placeholder="Write a short description about yourself..."
        placeholderTextColor="#8A8A9A"
        multiline
        numberOfLines={5}
        value={data.description}
        onChangeText={(v) => update("description", v)}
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

// Step 4 – Membership type

function Step4({
  data,
  update,
  onBack,
  onSubmit,
  loading,
  managerCode,
  setManagerCode
}: {
  data: ProfileData;
  update: (k: keyof ProfileData, v: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading: boolean;
  managerCode: string;
  setManagerCode: (v: string) => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={accountStyle.stepContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={accountStyle.title}>Membership Type</Text>
      <Text style={accountStyle.subtitle}>
        Paid members get full functionality
      </Text>
      <Text style={accountStyle.subtitle}>Paid price: $500 one-time fee</Text>

      <SimpleDropdown
        label="Member Type"
        options={MEMBER_TYPE}
        value={data.memberType}
        onChange={(val) => update("memberType", val)}
      />

      {data.memberType === "Product Manager" && (
        <StyledInput
          placeholder="Product Manager Code"
          value={managerCode}
          onChangeText={setManagerCode}
          keyboardType="numeric"
        />
      )}

      <View style={accountStyle.navRow}>
        <TouchableOpacity style={accountStyle.backBtn} onPress={onBack}>
          <Text style={accountStyle.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={accountStyle.submitBtn}
          onPress={onSubmit}
          disabled={loading}>
          <Text style={accountStyle.submitBtnText}>
            {loading ? "Creating..." : "Create Profile"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Main component

export default function ProfileCreationScreen() {
  const { token } = useAuth();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [allRoles, setAllRoles] = useState<ITRole[]>([]);

  const [profile, setProfile] = useState<ProfileData>({
    firstName: "",
    lastName: "",
    nickName: "",
    gender: "",
    salutation: "",
    roleName: "",
    yearsExp: "",
    country: "",
    province: "",
    city: "",
    latitude: null,
    longitude: null,
    photoUri: "",
    photoBase64: "",
    description: "",
    memberType: "",
  });

  const [managerCode, setManagerCode] = useState("");

  useEffect(() => {
    // Fetch roles
    fetch(`${API_BASE}/roles`)
      .then((r) => r.json())
      .then((data: ITRole[]) => setAllRoles(data))
      .catch(() => { });

    // Fetch location via IP (for city/province/country)
    fetch("http://ip-api.com/json/")
      .then((r) => r.json())
      .then((loc) =>
        setProfile((prev) => ({
          ...prev,
          country: prev.country || loc.country || "",
          province: prev.province || loc.regionName || "",
          city: prev.city || loc.city || "",
          latitude: prev.latitude ?? loc.lat ?? null,
          longitude: prev.longitude ?? loc.lon ?? null,
        })),
      )
      .catch(() => { });
  }, []);

  const update = (key: keyof ProfileData, value: string) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const params = useLocalSearchParams();
  const memberId = params.memberId;

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);

    try {
      if (
        !profile.firstName.trim() ||
        !profile.lastName.trim() ||
        !profile.nickName.trim() ||
        !profile.salutation.trim() ||
        !profile.gender.trim() ||
        !profile.description.trim() ||
        !profile.city.trim() ||
        !profile.province.trim() ||
        !profile.country.trim() ||
        !profile.memberType.trim()
      )
        throw new Error("Please fill in all required fields");

      if (profile.firstName.trim().length > 50)
        throw new Error("First name is too long (max 50 characters)");
      if (profile.lastName.trim().length > 50)
        throw new Error("Last name is too long (max 50 characters)");
      if (profile.nickName.trim().length > 50)
        throw new Error("Nick name is too long (max 50 characters)");

      if (profile.memberType === "Product Manager" && managerCode !== "12345")
        throw new Error("Product manager code is not correct");

      const matchedRole = allRoles.find((r) => r.RoleName === profile.roleName);

      const response = await fetch(`${API_BASE}/createProfile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          FirstName: profile.firstName.trim(),
          LastName: profile.lastName.trim(),
          NickName: profile.nickName.trim(),
          Salutation: profile.salutation,
          Gender: profile.gender,
          Description: profile.description.trim(),
          City: profile.city.trim(),
          Province: profile.province.trim(),
          Country: profile.country.trim(),
          MemberType: profile.memberType,
          RoleID: matchedRole?.RoleID ?? null,
          YearsExp: profile.yearsExp ? parseInt(profile.yearsExp, 10) : null,
          Photo: profile.photoBase64 || null,
          MemberID: memberId,
          Latitude: profile.latitude ?? 0,
          Longitude: profile.longitude ?? 0,
        }),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Unable to create profile");
      }

      if (profile.memberType === "Product Manager") {
        router.replace("/swipePage");
        return;
      }
      else {
        router.push({
          pathname: "/skillPickingPage",
          params: { memberId },
        });
      }
    } catch (error: any) {
      Alert.alert("Error", error.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={accountStyle.container}>
        <KeyboardAvoidingView style={{ flex: 1 }}>
          <ProgressBar step={step} totalSteps={4} />

          {step === 1 && (
            <Step1
              data={profile}
              update={update}
              onNext={() => setStep(2)}
              roles={allRoles.map((r) => r.RoleName)}
            />
          )}
          {step === 2 && (
            <Step2
              data={profile}
              update={update}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}
          {step === 3 && (
            <Step3
              data={profile}
              update={update}
              onBack={() => setStep(2)}
              onNext={() => setStep(4)}
            />
          )}
          {step === 4 && (
            <Step4
              data={profile}
              update={update}
              onBack={() => setStep(3)}
              onSubmit={handleSubmit}
              loading={loading}
              managerCode={managerCode}
              setManagerCode={setManagerCode}
            />
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
