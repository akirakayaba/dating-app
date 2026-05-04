import { Redirect } from "expo-router";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { token } = useAuth();
  return <Redirect href={token ? "/swipePage" : "/accountSetupOrLoginPage"} />;
}
