import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { AuthProvider } from "@/context/AuthContext";
import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "homePage",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack initialRouteName="homePage">
          <Stack.Screen
            name="accountSetupOrLoginPage"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="profileCreationPage"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="skillPickingPage"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="homePage" options={{ headerShown: false }} />
          <Stack.Screen name="swipePage" options={{ headerShown: false }} />
          <Stack.Screen
            name="memberProfilePage"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="matchesPage" options={{ headerShown: false }} />
          <Stack.Screen name="myProfilePage" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}
