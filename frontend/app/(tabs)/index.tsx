import { router } from "expo-router";
import MatchScreen from "../MatchScreen";

export default function HomeScreen() {
  return (
    <MatchScreen
      user1Name="You"
      user2Name="Alex"
      onSendMessage={() => alert("Message sent!")}
      onKeepSwiping={() => router.replace("/(tabs)")}
    />
  );
}
