import MatchScreen from "@/app/MatchScreen";
import { API_BASE } from "@/constants/api";
import { useAuth } from "@/context/AuthContext";
import { swipeStyle } from "@/stylesheets/Swipestyle";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  Modal,
  PanResponder,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { FreeMemberPage } from "../components/ui/freeMemberPage";
import { StatisticsPage } from "../components/ui/statisticsPage";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;
const SWIPE_OUT_DURATION = 260;

// Types matching the /feed response shape

interface FeedMember {
  Rank: number;
  Score: number;
  IsStableMatch: number;
  MemberID: number;
  FirstName: string;
  NickName: string;
  Gender: string;
  City: string;
  Province: string;
  Country: string;
  Description: string;
  YearsExp: number | null;
  RoleName: string;
  RoleCategory: string;
}

// Profile card

function ProfileCard({
  member,
  rating,
  onRatingChange,
}: {
  member: FeedMember;
  rating: number;
  onRatingChange: (value: number) => void;
}) {
  const goToProfile = () => {
    router.push({
      pathname: "/memberProfilePage",
      params: {
        memberId: member.MemberID.toString(),
        nickName: member.NickName,
        firstName: member.FirstName,
        lastName: "",
        city: member.City,
        province: member.Province,
        description: member.Description,
        photoUri: "",
        skills: JSON.stringify([{ skillName: member.RoleName }]),
      },
    });
  };

  return (
    <View style={swipeStyle.card}>
      {member.IsStableMatch === 1 && (
        <View
          style={
            swipeStyle.stableMatchBanner ?? {
              position: "absolute",
              top: 12,
              right: 12,
              backgroundColor: "rgba(108, 99, 255, 0.9)",
              borderRadius: 10,
              paddingHorizontal: 10,
              paddingVertical: 4,
              zIndex: 10,
            }
          }
        >
          <Text style={{ color: "#fff", fontSize: 11, fontWeight: "700" }}>
            ⭐ High Compatibility
          </Text>
        </View>
      )}

      <View style={swipeStyle.photoContainer}>
        <View style={swipeStyle.photoPlaceholder}>
          <Text style={swipeStyle.photoInitial}>
            {member.NickName?.[0]?.toUpperCase() ?? "?"}
          </Text>
        </View>
      </View>

      <View style={swipeStyle.info}>
        <Text style={swipeStyle.name}>{member.NickName}</Text>
        <Text style={swipeStyle.location}>
          {member.City}, {member.Province}
        </Text>
        <Text style={swipeStyle.bio} numberOfLines={2}>
          {member.Description}
        </Text>
        <View style={swipeStyle.chipsWrap}>
          <View style={swipeStyle.chip}>
            <Text style={swipeStyle.chipText}>{member.RoleName}</Text>
          </View>
          {member.YearsExp != null && (
            <View style={swipeStyle.chip}>
              <Text style={swipeStyle.chipText}>{member.YearsExp} yrs exp</Text>
            </View>
          )}
          <View
            style={[
              swipeStyle.chip,
              { backgroundColor: "rgba(108,99,255,0.15)" },
            ]}
          >
            <Text style={[swipeStyle.chipText, { color: "#A78BFA" }]}>
              {member.Score?.toFixed(0)}% match
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={swipeStyle.viewProfileBtn}
          onPress={goToProfile}
          activeOpacity={0.8}
        >
          <Text style={swipeStyle.viewProfileText}>View Profile</Text>
        </TouchableOpacity>

        <StarRating rating={rating} onRatingChange={onRatingChange} />
      </View>
    </View>
  );
}

// Swipeable card

function SwipeableCard({
  member,
  isTop,
  onSwipeLeft,
  onSwipeRight,
  rating,
  onRatingChange,
}: {
  member: FeedMember;
  isTop: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  rating: number;
  onRatingChange: (value: number) => void;
}) {
  const position = useRef(new Animated.ValueXY()).current;

  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ["-6deg", "0deg", "6deg"],
    extrapolate: "clamp",
  });

  const likeOpacity = position.x.interpolate({
    inputRange: [20, 80],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const passOpacity = position.x.interpolate({
    inputRange: [-80, -20],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isTop,
      onPanResponderMove: (_, g) => position.setValue({ x: g.dx, y: g.dy }),
      onPanResponderRelease: (_, g) => {
        if (g.dx > SWIPE_THRESHOLD) swipeOut("right");
        else if (g.dx < -SWIPE_THRESHOLD) swipeOut("left");
        else resetPosition();
      },
    }),
  ).current;

  const swipeOut = (direction: "left" | "right") => {
    const x = direction === "right" ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: SWIPE_OUT_DURATION,
      useNativeDriver: true,
    }).start(() => (direction === "right" ? onSwipeRight() : onSwipeLeft()));
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  if (!isTop) {
    return (
      <Animated.View style={[swipeStyle.cardContainer, swipeStyle.cardBehind]}>
        <ProfileCard
          member={member}
          rating={rating}
          onRatingChange={onRatingChange}
        />
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        swipeStyle.cardContainer,
        {
          transform: [
            { translateX: position.x },
            { translateY: position.y },
            { rotate },
          ],
        },
      ]}
      {...panResponder.panHandlers}
    >
      <Animated.View style={[swipeStyle.stampLike, { opacity: likeOpacity }]}>
        <Text style={swipeStyle.stampTextLike}>SYNC</Text>
      </Animated.View>
      <Animated.View style={[swipeStyle.stampPass, { opacity: passOpacity }]}>
        <Text style={swipeStyle.stampTextPass}>PASS</Text>
      </Animated.View>
      <ProfileCard
        member={member}
        rating={rating}
        onRatingChange={onRatingChange}
      />
    </Animated.View>
  );
}

// Empty state

function EmptyState({ onRefresh }: { onRefresh: () => void }) {
  return (
    <View style={swipeStyle.emptyState}>
      <Text style={swipeStyle.emptyTitle}>No more profiles</Text>
      <Text style={swipeStyle.emptySubtitle}>
        Check back later — the matching pipeline runs nightly to refresh your
        feed.
      </Text>
      <TouchableOpacity
        style={{ marginTop: 16, padding: 12 }}
        onPress={onRefresh}
      >
        <Text style={{ color: "#6C63FF", fontWeight: "600" }}>Refresh</Text>
      </TouchableOpacity>
    </View>
  );
}

function StarRating({
  rating,
  onRatingChange,
}: {
  rating: number;
  onRatingChange: (value: number) => void;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 6 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onRatingChange(star)}>
          <Ionicons
            name={star <= (rating || 0) ? "star" : "star-outline"}
            color={star <= (rating || 0) ? "#fff700" : "#ffffff"}
            size={24}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

let MemberType = "";

// Main screen

export default function SwipePage() {
  const { token, memberId, clearAuth } = useAuth();
  const [feed, setFeed] = useState<FeedMember[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadingFeed, setLoadingFeed] = useState(true);
  const [matchedMember, setMatchedMember] = useState<FeedMember | null>(null);
  const [ratings, setRatings] = useState<Record<number, number>>({});

  const loadFeed = useCallback(async () => {
    if (!token) {
      router.replace("/accountSetupOrLoginPage");
      return;
    }

    try {
      const profileRes = await fetch(`${API_BASE}/getProfile/${memberId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      //check to see type of member, and then change the
      //ui depending on their member type
      if (profileRes.ok) {
        const raw = await profileRes.json();
        // API returns [[{...}]] or [{...}]
        const p = Array.isArray(raw[0]) ? raw[0][0] : raw[0];

        if (p) {
          MemberType = p.MemberType;
        }
      }

      if (MemberType === "Paid") {
        setLoadingFeed(true);

        const res = await fetch(`${API_BASE}/feed?page=1&pageSize=50`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401 || res.status === 403) {
          router.replace("/accountSetupOrLoginPage");
          return;
        }

        if (!res.ok) throw new Error("Failed to load feed");

        const data: FeedMember[] = await res.json();
        setFeed(data);
        setCurrentIndex(0);
      }
    } catch (error: any) {
      Alert.alert("Error", error.message ?? "Could not load feed");
    } finally {
      setLoadingFeed(false);
    }
  }, [token, memberId]);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const recordSwipe = async (targetId: number, action: "like" | "pass") => {
    try {
      await fetch(`${API_BASE}/swipe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ targetId, action }),
      });
    } catch {
      // Best-effort; don't interrupt UX
    }
  };

  const checkForMatch = async (targetId: number): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/matches`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return false;
      const matches: { MemberID: number }[] = await res.json();
      return matches.some((m) => m.MemberID === targetId);
    } catch {
      return false;
    }
  };

  const handleSwipeRight = async () => {
    const target = feed[currentIndex];
    setCurrentIndex((prev) => prev + 1);
    await recordSwipe(target.MemberID, "like");
    const isMatch = await checkForMatch(target.MemberID);
    if (isMatch) setMatchedMember(target);
  };

  const handleSwipeLeft = () => {
    const target = feed[currentIndex];
    setCurrentIndex((prev) => prev + 1);
    recordSwipe(target.MemberID, "pass");
  };

  const renderCards = () => {
    if (loadingFeed) return null;
    if (currentIndex >= feed.length) return <EmptyState onRefresh={loadFeed} />;

    return feed
      .slice(currentIndex, currentIndex + 2)
      .reverse()
      .map((member, i, arr) => (
        <SwipeableCard
          key={`${member.MemberID}-${currentIndex}`}
          member={member}
          isTop={i === arr.length - 1}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          rating={ratings[member.MemberID]}
          onRatingChange={(val) => {
            setRatings((prev) => ({
              ...prev,
              [member.MemberID]: val,
            }));
          }}
        />
      ));
  };

  const topMember = feed[currentIndex];

  const handleRating = async (score: number) => {
    try {
      const res = await fetch(`${API_BASE}/addRating`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          MemberID: memberId,
          Rating: score,
        }),
      });
    } catch (error) {
      //rating could not be sent
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={swipeStyle.screen}>
        <View style={swipeStyle.header}>
          <View>
            <Text style={swipeStyle.headerTitle}>SyncUP</Text>
            <Text style={swipeStyle.headerSub}>Find your match</Text>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            {MemberType === "Paid" && (
              <>
                <TouchableOpacity
                  onPress={() => router.push({ pathname: "/matchesPage" })}
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Ionicons name="heart-outline" size={22} color="#A78BFA" />

                  <Text style={{ color: "#A78BFA", fontWeight: "600" }}>
                    Matches
                  </Text>
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity
              onPress={() => router.push("/myProfilePage")}
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <Ionicons
                name="person-circle-outline"
                size={22}
                color="#6C63FF"
              />
              <Text style={{ color: "#6C63FF", fontWeight: "600" }}>
                Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {MemberType === "Product Manager" ? (
          <StatisticsPage />
        ) : MemberType === "Paid" ? (
          <>
            {loadingFeed ? (
              <View style={swipeStyle.deck}>
                <ActivityIndicator size="large" color="#6C63FF" />
              </View>
            ) : (
              <View style={swipeStyle.deck}>{renderCards()}</View>
            )}

            {!loadingFeed && topMember && currentIndex < feed.length && (
              <View style={swipeStyle.actions}>
                <TouchableOpacity
                  style={swipeStyle.passBtn}
                  onPress={handleSwipeLeft}
                  activeOpacity={0.8}
                >
                  <Text style={swipeStyle.passBtnText}>Pass</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={swipeStyle.syncBtn}
                  onPress={handleSwipeRight}
                  activeOpacity={0.8}
                >
                  <Text style={swipeStyle.syncBtnText}>Sync</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : (
          <FreeMemberPage />
        )}

        {/* Match celebration overlay */}
        <Modal
          visible={matchedMember !== null}
          animationType="fade"
          transparent={false}
          statusBarTranslucent
        >
          {matchedMember && (
            <MatchScreen
              user2Name={matchedMember.NickName}
              onKeepSwiping={() => setMatchedMember(null)}
              onSendMessage={() => setMatchedMember(null)}
            />
          )}
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
