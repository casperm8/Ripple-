import { useAuth } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CodeCard } from "@/components/CodeCard";
import { EmptyState } from "@/components/EmptyState";
import { useColors } from "@/hooks/useColors";
import {
  useDeleteCode,
  useGetMyClaims,
  useGetMyCodes,
} from "@workspace/api-client-react";

type Tab = "codes" | "claims";

export default function ActivityScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isSignedIn } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("codes");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const codesQuery = useGetMyCodes({ limit: 50 });
  const claimsQuery = useGetMyClaims({ limit: 50 });
  const deleteMutation = useDeleteCode();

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
            styles.authIcon,
            { backgroundColor: colors.secondary, borderRadius: colors.radius },
          ]}
        >
          <Feather name="list" size={32} color={colors.primary} />
        </View>
        <Text style={[styles.authTitle, { color: colors.foreground }]}>
          Sign in to see activity
        </Text>
        <Text style={[styles.authDesc, { color: colors.mutedForeground }]}>
          Track your posted codes and claimed rewards.
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.authBtn,
            {
              backgroundColor: colors.primary,
              borderRadius: colors.radius,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={() => router.push("/sign-in")}
        >
          <Text style={[styles.authBtnText, { color: colors.primaryForeground }]}>
            Sign In
          </Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteMutation.mutateAsync({ id });
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      codesQuery.refetch();
    } catch (err: any) {
      Alert.alert("Error", "Could not delete this code.");
    } finally {
      setDeletingId(null);
    }
  };

  const myCodes = codesQuery.data?.codes ?? [];
  const myClaims = claimsQuery.data?.claims ?? [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topInset + 8,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.screenTitle, { color: colors.foreground }]}>
          Activity
        </Text>

        <View
          style={[
            styles.segmentedControl,
            {
              backgroundColor: colors.muted,
              borderRadius: colors.radius - 4,
            },
          ]}
        >
          <Pressable
            style={[
              styles.segment,
              activeTab === "codes" && [
                styles.segmentActive,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius - 6,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.08,
                  shadowRadius: 2,
                  elevation: 1,
                },
              ],
            ]}
            onPress={() => setActiveTab("codes")}
          >
            <Feather
              name="tag"
              size={14}
              color={
                activeTab === "codes" ? colors.primary : colors.mutedForeground
              }
            />
            <Text
              style={[
                styles.segmentText,
                {
                  color:
                    activeTab === "codes"
                      ? colors.foreground
                      : colors.mutedForeground,
                  fontFamily:
                    activeTab === "codes"
                      ? "Inter_600SemiBold"
                      : "Inter_400Regular",
                },
              ]}
            >
              My Codes
            </Text>
            {myCodes.length > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      activeTab === "codes" ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    {
                      color:
                        activeTab === "codes"
                          ? colors.primaryForeground
                          : colors.mutedForeground,
                    },
                  ]}
                >
                  {myCodes.length}
                </Text>
              </View>
            )}
          </Pressable>

          <Pressable
            style={[
              styles.segment,
              activeTab === "claims" && [
                styles.segmentActive,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius - 6,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.08,
                  shadowRadius: 2,
                  elevation: 1,
                },
              ],
            ]}
            onPress={() => setActiveTab("claims")}
          >
            <Feather
              name="download"
              size={14}
              color={
                activeTab === "claims" ? colors.primary : colors.mutedForeground
              }
            />
            <Text
              style={[
                styles.segmentText,
                {
                  color:
                    activeTab === "claims"
                      ? colors.foreground
                      : colors.mutedForeground,
                  fontFamily:
                    activeTab === "claims"
                      ? "Inter_600SemiBold"
                      : "Inter_400Regular",
                },
              ]}
            >
              My Claims
            </Text>
            {myClaims.length > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      activeTab === "claims" ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    {
                      color:
                        activeTab === "claims"
                          ? colors.primaryForeground
                          : colors.mutedForeground,
                    },
                  ]}
                >
                  {myClaims.length}
                </Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      {activeTab === "codes" ? (
        <FlatList
          data={myCodes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CodeCard
              code={item}
              onDelete={handleDelete}
              deleteLoading={deletingId === item.id}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={codesQuery.isRefetching}
              onRefresh={codesQuery.refetch}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            codesQuery.isLoading ? null : (
              <EmptyState
                icon="tag"
                title="No codes posted"
                description="Post your first referral code to see it here."
              />
            )
          }
          scrollEnabled={true}
        />
      ) : (
        <FlatList
          data={myClaims}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View
              style={[
                styles.claimCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <View style={styles.claimHeader}>
                <Text
                  style={[styles.claimTitle, { color: colors.foreground }]}
                  numberOfLines={1}
                >
                  {item.codeTitle}
                </Text>
                <Text
                  style={[styles.claimDate, { color: colors.mutedForeground }]}
                >
                  {new Date(item.claimedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </Text>
              </View>
              <View
                style={[
                  styles.claimCodeBox,
                  {
                    backgroundColor: colors.secondary,
                    borderRadius: colors.radius - 4,
                  },
                ]}
              >
                <Feather name="tag" size={14} color={colors.primary} />
                <Text style={[styles.claimCode, { color: colors.primary }]}>
                  {item.code}
                </Text>
              </View>
              <Text
                style={[styles.claimCat, { color: colors.mutedForeground }]}
              >
                {item.category.charAt(0).toUpperCase() +
                  item.category.slice(1).toLowerCase()}
              </Text>
            </View>
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={claimsQuery.isRefetching}
              onRefresh={claimsQuery.refetch}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            claimsQuery.isLoading ? null : (
              <EmptyState
                icon="download"
                title="No claims yet"
                description="Browse and claim codes to see them here."
              />
            )
          }
          scrollEnabled={true}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  segmentedControl: {
    flexDirection: "row",
    padding: 4,
  },
  segment: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    gap: 6,
  },
  segmentActive: {},
  segmentText: { fontSize: 14 },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  badgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  list: { paddingTop: 8, paddingBottom: 24, flexGrow: 1 },
  claimCard: {
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 14,
    borderWidth: 1,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  claimHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  claimTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
  },
  claimDate: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  claimCodeBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  claimCode: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.5,
  },
  claimCat: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  authContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 40,
    gap: 16,
  },
  authIcon: {
    width: 72,
    height: 72,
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
  authBtn: {
    width: "100%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  authBtnText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
});
