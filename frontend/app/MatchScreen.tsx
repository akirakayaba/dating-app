import { matchScreenStyle } from "@/stylesheets/matchScreenStyle";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  GestureResponderEvent,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type ContactInfo = {
  MemberContactDetailsID: number;
  PreferredContactMethod: string;
  ContactIdentifier: string;
  MemberID: number;
};

type MatchScreenProps = {
  user1Image?: string;
  user2Image?: string;
  user1Name?: string;
  user2Name?: string;
  user2Id?: number;
  onSendMessage?: (event: GestureResponderEvent) => void;
  onKeepSwiping?: (event: GestureResponderEvent) => void;
};

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE;

const MatchScreen: React.FC<MatchScreenProps> = ({
  user1Image = "https://randomuser.me/api/portraits/women/44.jpg",
  user2Image = "https://randomuser.me/api/portraits/men/32.jpg",
  user1Name = "You",
  user2Name = "Name could not load",
  user2Id = 5,
  onSendMessage,
  onKeepSwiping,
}) => {
  const titleScale = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const avatar1X = useRef(new Animated.Value(-120)).current;
  const avatar2X = useRef(new Animated.Value(120)).current;
  const avatarOpacity = useRef(new Animated.Value(0)).current;
  const heartScale = useRef(new Animated.Value(0)).current;
  const contentY = useRef(new Animated.Value(40)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const heartBeat = useRef(new Animated.Value(1)).current;

  const [contactModalVisible, setContactModalVisible] = useState(false);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const lastEvent = useRef<GestureResponderEvent | null>(null);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(titleScale, {
          toValue: 1,
          friction: 5,
          tension: 120,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(avatar1X, {
          toValue: 0,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.spring(avatar2X, {
          toValue: 0,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(avatarOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(heartScale, {
        toValue: 1,
        friction: 4,
        tension: 150,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(contentY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(heartBeat, {
            toValue: 1.2,
            duration: 160,
            useNativeDriver: true,
          }),
          Animated.timing(heartBeat, {
            toValue: 1.0,
            duration: 160,
            useNativeDriver: true,
          }),
          Animated.timing(heartBeat, {
            toValue: 1.12,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(heartBeat, {
            toValue: 1.0,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.delay(900),
        ]),
      ).start();
    });
  }, []);

  const handleSendMessage = async (event: GestureResponderEvent) => {
    lastEvent.current = event;
    setContactInfo(null);
    setContactError(null);
    setContactModalVisible(true);

    if (!user2Id) {
      setContactError("No user ID provided.");
      return;
    }

    setContactLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/getContact/${user2Id}`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data: ContactInfo[] = await res.json();
      if (data.length === 0) throw new Error("No contact info found.");
      setContactInfo(data[0]);
    } catch (err: any) {
      setContactError(err.message || "Failed to load contact info.");
    } finally {
      setContactLoading(false);
    }
  };

  const handleCloseModal = () => {
    setContactModalVisible(false);
    if (lastEvent.current) {
      onSendMessage?.(lastEvent.current);
    }
  };

  const methodIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case "email":
        return "✉️";
      case "phone":
        return "📞";
      case "sms":
        return "💬";
      default:
        return "📋";
    }
  };

  return (
    <LinearGradient
      colors={["#0d0d1a", "#1a0d1a", "#0d0d1a"]}
      style={matchScreenStyle.container}
    >
      <View style={matchScreenStyle.glowLeft} />
      <View style={matchScreenStyle.glowRight} />

      <Animated.View
        style={[
          matchScreenStyle.titleWrap,
          { opacity: titleOpacity, transform: [{ scale: titleScale }] },
        ]}
      >
        <Text style={matchScreenStyle.title}>{"It's a Match!"}</Text>
        <Text style={matchScreenStyle.subtitle}>
          {user1Name} and {user2Name} Synced each other
        </Text>
      </Animated.View>

      <View style={matchScreenStyle.avatarsRow}>
        <Animated.View
          style={[
            matchScreenStyle.avatarWrapper,
            { opacity: avatarOpacity, transform: [{ translateX: avatar1X }] },
          ]}
        >
          <LinearGradient
            colors={["#ff4d67", "#ff8fab"]}
            style={matchScreenStyle.avatarRing}
          >
            <Image
              source={{ uri: user1Image }}
              style={matchScreenStyle.avatar}
            />
          </LinearGradient>
          <Text style={matchScreenStyle.avatarName}>{user1Name}</Text>
        </Animated.View>

        <Animated.View
          style={[
            matchScreenStyle.heartBadge,
            { transform: [{ scale: heartScale }, { scale: heartBeat }] },
          ]}
        >
          <LinearGradient
            colors={["#ff4d67", "#ff8fab"]}
            style={matchScreenStyle.heartGradient}
          >
            <Text style={matchScreenStyle.heartEmoji}>💗</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={[
            matchScreenStyle.avatarWrapper,
            { opacity: avatarOpacity, transform: [{ translateX: avatar2X }] },
          ]}
        >
          <LinearGradient
            colors={["#1fc8db", "#7b5ea7"]}
            style={matchScreenStyle.avatarRing}
          >
            <Image
              source={{ uri: user2Image }}
              style={matchScreenStyle.avatar}
            />
          </LinearGradient>
          <Text style={matchScreenStyle.avatarName}>{user2Name}</Text>
        </Animated.View>
      </View>

      <Animated.View
        style={[
          matchScreenStyle.actions,
          { opacity: contentOpacity, transform: [{ translateY: contentY }] },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSendMessage}
          style={matchScreenStyle.primaryBtnWrap}
        >
          <LinearGradient
            colors={["#ff4d67", "#ff8fab"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={matchScreenStyle.primaryBtn}
          >
            <Text style={matchScreenStyle.primaryText}>Send Message</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={onKeepSwiping}
          style={matchScreenStyle.secondaryBtn}
        >
          <Text style={matchScreenStyle.secondaryText}>Keep Swiping →</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* ── Contact Info Modal ── */}
      <Modal
        transparent
        animationType="fade"
        visible={contactModalVisible}
        onRequestClose={handleCloseModal}
      >
        <TouchableWithoutFeedback onPress={handleCloseModal}>
          <View style={modalStyles.overlay}>
            <TouchableWithoutFeedback>
              <View style={modalStyles.card}>
                {/* Header */}
                <LinearGradient
                  colors={["#ff4d67", "#ff8fab"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={modalStyles.header}
                >
                  <Image
                    source={{ uri: user2Image }}
                    style={modalStyles.headerAvatar}
                  />
                  <Text style={modalStyles.headerName}>{user2Name}</Text>
                  <Text style={modalStyles.headerSub}>Contact Details</Text>
                </LinearGradient>

                {/* Body */}
                <View style={modalStyles.body}>
                  {contactLoading && (
                    <View style={modalStyles.centered}>
                      <ActivityIndicator size="large" color="#ff4d67" />
                      <Text style={modalStyles.loadingText}>
                        Fetching contact info…
                      </Text>
                    </View>
                  )}

                  {contactError && !contactLoading && (
                    <View style={modalStyles.centered}>
                      <Text style={modalStyles.errorEmoji}>⚠️</Text>
                      <Text style={modalStyles.errorText}>{contactError}</Text>
                    </View>
                  )}

                  {contactInfo && !contactLoading && (
                    <>
                      <View style={modalStyles.row}>
                        <Text style={modalStyles.rowLabel}>
                          Preferred Method
                        </Text>
                        <View style={modalStyles.methodBadge}>
                          <Text style={modalStyles.methodText}>
                            {methodIcon(contactInfo.PreferredContactMethod)}{" "}
                            {contactInfo.PreferredContactMethod.charAt(
                              0,
                            ).toUpperCase() +
                              contactInfo.PreferredContactMethod.slice(1)}
                          </Text>
                        </View>
                      </View>

                      <View style={modalStyles.divider} />

                      <View style={modalStyles.row}>
                        <Text style={modalStyles.rowLabel}>Contact</Text>
                        <Text style={modalStyles.rowValue}>
                          {contactInfo.ContactIdentifier}
                        </Text>
                      </View>
                    </>
                  )}
                </View>

                {/* Footer */}
                <TouchableOpacity
                  style={modalStyles.closeBtn}
                  onPress={handleCloseModal}
                  activeOpacity={0.8}
                >
                  <Text style={modalStyles.closeBtnText}>Close</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </LinearGradient>
  );
};

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  card: {
    width: "100%",
    borderRadius: 20,
    backgroundColor: "#1a1a2e",
    overflow: "hidden",
    shadowColor: "#ff4d67",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  header: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  headerAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  },
  headerName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },
  headerSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  body: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    minHeight: 100,
  },
  centered: {
    alignItems: "center",
    paddingVertical: 16,
  },
  loadingText: {
    marginTop: 10,
    color: "#aaa",
    fontSize: 14,
  },
  errorEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 14,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  rowLabel: {
    color: "#888",
    fontSize: 13,
    fontWeight: "500",
  },
  rowValue: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
    marginLeft: 12,
  },
  methodBadge: {
    backgroundColor: "rgba(255,77,103,0.15)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(255,77,103,0.3)",
  },
  methodText: {
    color: "#ff8fab",
    fontSize: 13,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    marginVertical: 4,
  },
  closeBtn: {
    marginHorizontal: 24,
    marginBottom: 20,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.07)",
    alignItems: "center",
  },
  closeBtnText: {
    color: "#ccc",
    fontSize: 15,
    fontWeight: "600",
  },
});

export default MatchScreen;
