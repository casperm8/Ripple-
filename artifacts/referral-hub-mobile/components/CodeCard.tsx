import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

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

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category.toLowerCase()] ?? "#6B7280";
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatCategory(cat: string): string {
  return cat.charAt(0).toUpperCase() + cat.slice(1).toLowerCase();
}

interface Code {
  id: number;
  title: string;
  description: string;
  category: string;
  maxClaims: number;
  claimCount: number;
  isExpired: boolean;
  expiresAt: string | null;
  createdAt: string;
  posterName: string;
  isClaimedByMe: boolean;
  isMine: boolean;
}

interface CodeCardProps {
  code: Code;
  onClaim?: (id: number) => void;
  onDelete?: (id: number) => void;
  claimLoading?: boolean;
  deleteLoading?: boolean;
  showActions?: boolean;
  revealedCode?: string;
}

export function CodeCard({
  code,
  onClaim,
  onDelete,
  claimLoading,
  deleteLoading,
  showActions = true,
  revealedCode,
}: CodeCardProps) {
  const colors = useColors();
  const catColor = getCategoryColor(code.category);
  const claimPct = Math.min((code.claimCount / code.maxClaims) * 100, 100);
  const isFull = code.claimCount >= code.maxClaims;
  const isUnavailable = isFull || code.isExpired;

  const handleClaim = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onClaim?.(code.id);
  };

  const handleDelete = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("Delete Code", "Remove this referral code from the hub?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => onDelete?.(code.id),
      },
    ]);
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.catBadge,
            { backgroundColor: catColor + "22" },
          ]}
        >
          <Text style={[styles.catText, { color: catColor }]}>
            {formatCategory(code.category)}
          </Text>
        </View>
        {code.isMine && (
          <View
            style={[
              styles.mineBadge,
              { backgroundColor: colors.secondary },
            ]}
          >
            <Text style={[styles.mineText, { color: colors.accentForeground }]}>
              Mine
            </Text>
          </View>
        )}
      </View>

      <Text
        style={[styles.title, { color: colors.foreground }]}
        numberOfLines={1}
      >
        {code.title}
      </Text>
      <Text
        style={[styles.description, { color: colors.mutedForeground }]}
        numberOfLines={2}
      >
        {code.description}
      </Text>

      {revealedCode && (
        <View
          style={[
            styles.revealedBox,
            { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 },
          ]}
        >
          <Feather name="tag" size={14} color={colors.primary} />
          <Text style={[styles.revealedCode, { color: colors.primary }]}>
            {revealedCode}
          </Text>
        </View>
      )}

      <View style={styles.progressRow}>
        <View style={[styles.progressTrack, { backgroundColor: colors.muted }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${claimPct}%` as any,
                backgroundColor: isFull ? colors.destructive : colors.primary,
              },
            ]}
          />
        </View>
        <Text style={[styles.claimCount, { color: colors.mutedForeground }]}>
          {code.claimCount}/{code.maxClaims}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.meta}>
          <Feather name="user" size={12} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {code.posterName}
          </Text>
          <Text style={[styles.metaDot, { color: colors.border }]}>·</Text>
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {formatDate(code.createdAt)}
          </Text>
        </View>

        {showActions && onClaim && !code.isMine && (
          <Pressable
            style={({ pressed }) => [
              styles.claimBtn,
              {
                backgroundColor:
                  code.isClaimedByMe || isUnavailable
                    ? colors.muted
                    : colors.primary,
                borderRadius: colors.radius - 4,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            onPress={handleClaim}
            disabled={code.isClaimedByMe || isUnavailable || claimLoading}
          >
            {claimLoading ? (
              <ActivityIndicator size="small" color={colors.primaryForeground} />
            ) : (
              <Text
                style={[
                  styles.claimBtnText,
                  {
                    color:
                      code.isClaimedByMe || isUnavailable
                        ? colors.mutedForeground
                        : colors.primaryForeground,
                  },
                ]}
              >
                {code.isClaimedByMe
                  ? "Claimed"
                  : isFull
                  ? "Full"
                  : code.isExpired
                  ? "Expired"
                  : "Claim"}
              </Text>
            )}
          </Pressable>
        )}

        {showActions && onDelete && code.isMine && (
          <Pressable
            style={({ pressed }) => [
              styles.deleteBtn,
              {
                backgroundColor: colors.muted,
                borderRadius: colors.radius - 4,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            onPress={handleDelete}
            disabled={deleteLoading}
          >
            {deleteLoading ? (
              <ActivityIndicator size="small" color={colors.destructive} />
            ) : (
              <Feather name="trash-2" size={16} color={colors.destructive} />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  catBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },
  catText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
  mineBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  mineText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  title: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  description: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  revealedBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  revealedCode: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  claimCount: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    minWidth: 36,
    textAlign: "right",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  metaDot: {
    fontSize: 12,
  },
  claimBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    minWidth: 68,
    alignItems: "center",
    justifyContent: "center",
  },
  claimBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  deleteBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
  },
});
