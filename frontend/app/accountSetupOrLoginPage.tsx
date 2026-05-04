import { StyledInput } from "@/components/ui/StyledInput";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { authStyle } from "@/stylesheets/authStyle";
import { dobStyle } from "@/stylesheets/dobStyle";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

type AuthMode = "login" | "signup";

const MAX_DOB = new Date(); // today — can't be born in the future
const MIN_DOB = new Date("1900-01-01");

export default function AuthScreen() {
  const { memberId, setAuth } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthDate, setBirthDate] = useState(""); // stored as YYYY-MM-DD string
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showIOSPicker, setShowIOSPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatDate = (d: Date) => d.toISOString().split("T")[0];

  const openDatePicker = () => {
    const initial = selectedDate ?? new Date(2000, 0, 1);
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: initial,
        mode: "date",
        maximumDate: MAX_DOB,
        minimumDate: MIN_DOB,
        onChange: (_event, date) => {
          if (date) {
            setSelectedDate(date);
            setBirthDate(formatDate(date));
          }
        },
      });
    } else {
      // iOS — toggle inline picker
      setShowIOSPicker((prev) => !prev);
    }
  };

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);

    try {
      if (mode === "signup") {
        if (!email.trim() || !password.trim() || !selectedDate)
          throw new Error("Email, password, and date of birth are required");

        if (email.trim().length > 255)
          throw new Error("Email is too many characters");
        if (password.trim().length > 255)
          throw new Error("Password is too many characters");

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email))
          throw new Error("Email is not in valid format");

        if (password.trim().length < 6)
          throw new Error("Password must be at least 6 characters");

        if (!selectedDate)
          throw new Error("Please select your date of birth");
        else {
          //check if user is 18 or older
          const todaysDate = new Date();

          let age = todaysDate.getFullYear() - selectedDate.getFullYear();
          const monthDifference = todaysDate.getMonth() - selectedDate.getMonth();

          if (monthDifference < 0 || (monthDifference === 0 && todaysDate.getDate() < selectedDate.getDate()))
            age--;

          if (age < 18)
            throw new Error("You must be at least 18 years old to create a SyncUP account");
        }

        // Create account
        const createRes = await fetch(`${API_BASE}/createAccount`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Email: email,
            Password: password,
            DateOfBirth: birthDate,
          }),
        });

        if (!createRes.ok) {
          const msg = await createRes.text();
          throw new Error(msg || "Unable to create account");
        }

        const { memberId } = await createRes.json();

        // Auto-login to get JWT
        const loginRes = await fetch(`${API_BASE}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ Email: email, Password: password }),
        });

        if (!loginRes.ok) throw new Error("Account created but login failed");

        const { token } = await loginRes.json();
        setAuth(token);

        router.push({
          pathname: "/profileCreationPage",
          params: { memberId },
        });
      }
      else {
        if (email.trim().length === 0 || password.trim().length === 0)
          throw new Error("Email and password cannot be empty");

        const loginRes = await fetch(`${API_BASE}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ Email: email, Password: password }),
        });

        if (!loginRes.ok) {
          if (loginRes.status === 401)
            throw new Error("Invalid email or password");
          throw new Error("Login failed, please try again");
        }

        const { token } = await loginRes.json();
        setAuth(token);

        router.replace("/swipePage");
      }
    }
    catch (error: any) {
      Alert.alert("Error", error.message ?? "Something went wrong");
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={authStyle.safe}>
        <KeyboardAvoidingView
          style={authStyle.flex}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={authStyle.container}
            keyboardShouldPersistTaps="handled"
          >
            <View style={authStyle.inner}>
              <View style={authStyle.logoBox}>
                <Image
                  source={require("../assets/images/syncuplogo1.png")}
                  style={authStyle.logoImage}
                  resizeMode="contain"
                />
              </View>

              <Text style={authStyle.titleText}>
                SyncUP
              </Text>

              <StyledInput
                placeholder="Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />

              <StyledInput
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              {mode === "signup" && (
                <>
                  <TouchableOpacity
                    style={dobStyle.btn}
                    onPress={openDatePicker}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={
                        birthDate
                          ? dobStyle.valueText
                          : dobStyle.placeholderText
                      }
                    >
                      {birthDate || "Date of Birth"}
                    </Text>
                    <Text style={dobStyle.icon}>📅</Text>
                  </TouchableOpacity>

                  {/* iOS inline picker */}
                  {showIOSPicker && Platform.OS === "ios" && (
                    <DateTimePicker
                      value={selectedDate ?? new Date(2000, 0, 1)}
                      mode="date"
                      display="spinner"
                      maximumDate={MAX_DOB}
                      minimumDate={MIN_DOB}
                      textColor="#FFFFFF"
                      onChange={(_event, date) => {
                        if (date) {
                          setSelectedDate(date);
                          setBirthDate(formatDate(date));
                        }
                      }}
                    />
                  )}
                </>
              )}

              <View style={authStyle.switcherContainer}>
                <TouchableOpacity
                  style={[
                    authStyle.switcherBtn,
                    mode === "login" && authStyle.switcherActive,
                  ]}
                  onPress={() => setMode("login")}
                >
                  <Text
                    style={[
                      authStyle.switcherText,
                      mode === "login" && authStyle.switcherTextActive,
                    ]}
                  >
                    Login
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    authStyle.switcherBtn,
                    mode === "signup" && authStyle.switcherActive,
                  ]}
                  onPress={() => setMode("signup")}
                >
                  <Text
                    style={[
                      authStyle.switcherText,
                      mode === "signup" && authStyle.switcherTextActive,
                    ]}
                  >
                    Sign Up
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={authStyle.submitBtn}
                onPress={handleSubmit}
                disabled={loading}
              >
                <Text style={authStyle.submitText}>
                  {loading
                    ? "Please wait..."
                    : mode === "login"
                      ? "Login"
                      : "Create Account"}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}