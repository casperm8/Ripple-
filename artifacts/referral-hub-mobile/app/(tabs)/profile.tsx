import { useAuth, useUser } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useGetMe } from "@workspace/api-client-react";

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isSignedIn, signOut } = useAuth();
  const { user } = useUser();
  const meQuery = useGetMe();

  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  if (!isSignedIn) {
    return (
      <View
        style={[
          styles.authContainer,
          { backgroundColor: colors.background, paddingTop: topInset + 60 },
        ]}
      >
        <View
          style={[
            styles.avatarPlaceholder,
            { backgroundColor: colors.secondary, borderRadius: 48 },
          ]}
        >
          <Feather name="user" size={36} color={colors.primary} />
        </View>
        <Text style={[styles.authTitle, { color: colors.foreground }]}>
          Your Profile
        </Text>
        <Text style={[styles.authDesc, { color: colors.mutedForeground }]}>
          Sign in to see your profile, tier, and posting limits.
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.primaryBtn,
            {
              backgroundColor: colors.primary,
              borderRadius: colors.radius,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={() => router.push("/sign-in")}
        >
          <Text style={[styles.primaryBtnText, { color: colors.primaryForeground }]}>
            Sign In
          </Text>
        </Pressable>
      </View>
    );
  }

  const me = meQuery.data;
  const isPro = me?.tier === "pro";

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          await signOut();
        },
      },
    ]);
  };

  const displayName =
    user?.fullName ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "User";

  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.scroll,
        { paddingTop: topInset + 16, paddingBottom: bottomInset + 24 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.foreground }]}>
        Profile
      </Text>

      <View
        style={[
          styles.profileCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderRadius: colors.radius,
          },
        ]}
      >
        <View
          style={[
            styles.avatar,
            { backgroundColor: colors.secondary, borderRadius: 40 },
          ]}
        >
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {displayName.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: colors.foreground }]}>
            {displayName}
          </Text>
          <Text style={[styles.userEmail, { color: colors.mutedForeground }]}>
            {email}
          </Text>
        </View>

        <View
          style={[
            styles.tierBadge,
            {
              backgroundColor: isPro ? colors.pro + "22" : colors.muted,
              borderRadius: 99,
            },
          ]}
        >
          {isPro && (
            <Feather name="zap" size={12} color={colors.pro} />
          )}
          <Text
            style={[
              styles.tierText,
              { color: isPro ? colors.pro : colors.mutedForeground },
            ]}
          >
            {isPro ? "Pro" : "Free"}
          </Text>
        </View>
      </View>

      {me && (
        <View
          style={[
            styles.statsCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Usage
          </Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.foreground }]}>
                {me.codesPostedThisWeek}
                {me.weeklyPostLimit !== null && (
                  <Text style={{ color: colors.mutedForeground }}>
                    {" "}/ {me.weeklyPostLimit}
                  </Text>
                )}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
                Posts this week
              </Text>
            </View>
            <View
              style={[styles.statDivider, { backgroundColor: colors.border }]}
            />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.foreground }]}>
                {me.requestsToday}
                {me.dailyRequestLimit !== null && (
                  <Text style={{ color: colors.mutedForeground }}>
                    {" "}/ {me.dailyRequestLimit}
                  </Text>
                )}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
                Claims today
              </Text>
            </View>
          </View>
        </View>
      )}

      {!isPro && (
        <View
          style={[
            styles.upgradeCard,
            {
              backgroundColor: colors.primary,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Feather name="zap" size={20} color="#FBBF24" />
          <View style={styles.upgradeInfo}>
            <Text style={[styles.upgradeTitle, { color: "#FFFFFF" }]}>
              Upgrade to Pro
            </Text>
            <Text style={[styles.upgradeDesc, { color: "rgba(255,255,255,0.75)" }]}>
              Unlimited claims, unlimited posts, no ads
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color="rgba(255,255,255,0.6)" />
        </View>
      )}

      <View
        style={[
          styles.menuSection,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderRadius: colors.radius,
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.menuItem,
            { opacity: pressed ? 0.7 : 1, borderBottomColor: colors.border },
          ]}
          onPress={handleSignOut}
        >
          <Feather name="log-out" size={18} color={colors.destructive} />
          <Text style={[styles.menuItemText, { color: colors.destructive }]}>
            Sign Out
          </Text>
          <Feather
            name="chevron-right"
            size={16}
            color={colors.destructive + "80"}
          />
        </Pressable>
      </View>

      <Text style={[styles.footer, { color: colors.mutedForeground }]}>
        Referral Hub · Share codes, save money
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16, gap: 12 },
  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  profileCard: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  userInfo: { flex: 1 },
  userName: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  userEmail: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tierText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  statsCard: {
    padding: 16,
    borderWidth: 1,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  statsGrid: {
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    gap: 2,
  },
  statValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  statDivider: {
    width: 1,
    height: 40,
    marginHorizontal: 16,
  },
  upgradeCard: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  upgradeInfo: { flex: 1 },
  upgradeTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  upgradeDesc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  menuSection: {
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  menuItemText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    flex: 1,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 8,
    paddingBottom: 8,
  },
  authContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 40,
    gap: 16,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  authTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  authDesc: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
  primaryBtn: {
    width: "100%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  primaryBtnText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
});
