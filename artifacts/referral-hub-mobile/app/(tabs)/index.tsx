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
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CodeCard } from "@/components/CodeCard";
import { EmptyState } from "@/components/EmptyState";
import { useColors } from "@/hooks/useColors";

import {
  useClaimCode,
  useListCodes,
} from "@workspace/api-client-react";

const CATEGORIES = [
  "All",
  "Shopping",
  "Travel",
  "Tech",
  "Food",
  "Entertainment",
  "Finance",
  "Beauty",
  "Health",
  "Other",
];

export default function BrowseScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isSignedIn } = useAuth();

  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [claimingId, setClaimingId] = useState<number | null>(null);

  const { data, isLoading, refetch, isRefetching } = useListCodes({
    limit: 50,
    category: selectedCat === "All" ? undefined : selectedCat.toLowerCase(),
    search: search || undefined,
  });

  const claimMutation = useClaimCode();

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleClaim = async (id: number) => {
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }
    setClaimingId(id);
    try {
      const result = await claimMutation.mutateAsync({ id });
      await refetch();
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Code Claimed! 🎉",
        `Your code for "${result.title}":\n\n${result.code}`,
        [{ text: "Got it" }]
      );
    } catch (err: any) {
      const msg =
        err?.response?.data?.error ??
        err?.message ??
        "Could not claim this code.";
      Alert.alert("Claim Failed", msg);
    } finally {
      setClaimingId(null);
    }
  };

  const codes = data?.codes ?? [];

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
          Browse
        </Text>

        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            value={search}
            onChangeText={setSearch}
            placeholder="Search referral codes…"
            placeholderTextColor={colors.mutedForeground}
            returnKeyType="search"
            autoCorrect={false}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Feather name="x-circle" size={16} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              style={[
                styles.catChip,
                {
                  backgroundColor:
                    selectedCat === cat ? colors.primary : colors.muted,
                  borderRadius: 99,
                },
              ]}
              onPress={() => setSelectedCat(cat)}
            >
              <Text
                style={[
                  styles.catChipText,
                  {
                    color:
                      selectedCat === cat
                        ? colors.primaryForeground
                        : colors.mutedForeground,
                    fontFamily:
                      selectedCat === cat
                        ? "Inter_600SemiBold"
                        : "Inter_400Regular",
                  },
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={codes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CodeCard
            code={item}
            onClaim={handleClaim}
            claimLoading={claimingId === item.id}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          isLoading ? null : (
            <EmptyState
              icon="inbox"
              title="No codes yet"
              description={
                search
                  ? "Try a different search term"
                  : "Be the first to post a referral code!"
              }
            />
          )
        }
        scrollEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  catRow: {
    paddingBottom: 4,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  catChipText: {
    fontSize: 13,
  },
  list: {
    paddingTop: 8,
    paddingBottom: 24,
    flexGrow: 1,
  },
});
