import { useAuth } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useCreateCode } from "@workspace/api-client-react";

const CATEGORIES = [
  "shopping",
  "travel",
  "tech",
  "food",
  "entertainment",
  "finance",
  "beauty",
  "health",
  "other",
];

const CATEGORY_COLORS: Record<string, string> = {
  shopping: "#F59E0B",
  travel: "#10B981",
  tech: "#6366F1",
  food: "#EF4444",
  entertainment: "#8B5CF6",
  finance: "#0EA5E9",
  beauty: "#EC4899",
  health: "#14B8A6",
  other: "#6B7280",
};

export default function PostScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isSignedIn } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [category, setCategory] = useState("shopping");
  const [maxClaims, setMaxClaims] = useState("10");
  const [error, setError] = useState("");

  const createMutation = useCreateCode();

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
            styles.authIcon,
            { backgroundColor: colors.secondary, borderRadius: colors.radius },
          ]}
        >
          <Feather name="lock" size={32} color={colors.primary} />
        </View>
        <Text style={[styles.authTitle, { color: colors.foreground }]}>
          Sign in to post
        </Text>
        <Text style={[styles.authDesc, { color: colors.mutedForeground }]}>
          Create an account to share your referral codes with the community.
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

  const handleSubmit = async () => {
    setError("");
    if (!title.trim()) { setError("Title is required"); return; }
    if (!code.trim()) { setError("Referral code is required"); return; }
    if (!description.trim()) { setError("Description is required"); return; }
    const claims = parseInt(maxClaims);
    if (isNaN(claims) || claims < 1 || claims > 1000) {
      setError("Max claims must be between 1 and 1000");
      return;
    }

    try {
      await createMutation.mutateAsync({
        data: {
          title: title.trim(),
          description: description.trim(),
          code: code.trim(),
          category,
          maxClaims: claims,
        },
      });
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTitle("");
      setDescription("");
      setCode("");
      setCategory("shopping");
      setMaxClaims("10");
      router.push("/(tabs)");
    } catch (err: any) {
      const msg =
        err?.response?.data?.error ??
        err?.message ??
        "Failed to post code. Please try again.";
      setError(msg);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.scroll,
        { paddingTop: topInset + 16, paddingBottom: bottomInset + 24 },
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: colors.foreground }]}>
        Post a Code
      </Text>

      <View style={styles.form}>
        <View>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Title
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
                borderRadius: colors.radius - 4,
              },
            ]}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. $20 off your first Airbnb"
            placeholderTextColor={colors.mutedForeground}
            maxLength={100}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Referral Code
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.codeInput,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
                borderRadius: colors.radius - 4,
                fontFamily: "Inter_600SemiBold",
              },
            ]}
            value={code}
            onChangeText={setCode}
            placeholder="MYCODE2024"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="characters"
            maxLength={100}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Description
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.textarea,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
                borderRadius: colors.radius - 4,
              },
            ]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the deal and how to use it…"
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={3}
            maxLength={500}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Category
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {CATEGORIES.map((cat) => {
              const catColor = CATEGORY_COLORS[cat];
              const isSelected = category === cat;
              return (
                <Pressable
                  key={cat}
                  style={[
                    styles.catChip,
                    {
                      backgroundColor: isSelected
                        ? catColor + "33"
                        : colors.muted,
                      borderColor: isSelected ? catColor : colors.muted,
                      borderRadius: 99,
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Text
                    style={[
                      styles.catChipText,
                      {
                        color: isSelected ? catColor : colors.mutedForeground,
                        fontFamily: isSelected
                          ? "Inter_600SemiBold"
                          : "Inter_400Regular",
                      },
                    ]}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            Max Claims
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.shortInput,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
                borderRadius: colors.radius - 4,
              },
            ]}
            value={maxClaims}
            onChangeText={setMaxClaims}
            placeholder="10"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="number-pad"
          />
          <Text style={[styles.hint, { color: colors.mutedForeground }]}>
            How many people can claim this code (1–1000)
          </Text>
        </View>

        {error !== "" && (
          <View
            style={[
              styles.errorBox,
              {
                backgroundColor: colors.destructive + "15",
                borderRadius: colors.radius - 4,
              },
            ]}
          >
            <Feather name="alert-circle" size={14} color={colors.destructive} />
            <Text style={[styles.errorText, { color: colors.destructive }]}>
              {error}
            </Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.submitBtn,
            {
              backgroundColor: colors.primary,
              borderRadius: colors.radius,
              opacity: pressed || createMutation.isPending ? 0.85 : 1,
            },
          ]}
          onPress={handleSubmit}
          disabled={createMutation.isPending}
        >
          {createMutation.isPending ? (
            <ActivityIndicator color={colors.primaryForeground} />
          ) : (
            <Text
              style={[styles.submitText, { color: colors.primaryForeground }]}
            >
              Post Code
            </Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, gap: 4 },
  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  form: { gap: 16 },
  label: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 6,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    borderWidth: 1,
  },
  codeInput: {
    letterSpacing: 1,
  },
  textarea: {
    height: 90,
    paddingTop: 12,
    textAlignVertical: "top",
  },
  shortInput: {
    width: 120,
  },
  hint: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  catRow: { gap: 8, paddingBottom: 4 },
  catChip: { paddingHorizontal: 14, paddingVertical: 7 },
  catChipText: { fontSize: 13 },
  errorBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 12,
  },
  errorText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    flex: 1,
    lineHeight: 18,
  },
  submitBtn: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  submitText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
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
