import { posts as initialPosts, stories } from "@/src/data";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";

function useTheme(dark: boolean) {
  return dark
    ? {
        bg: "#0F172A",
        bar: "rgba(15,23,42,0.85)",
        card: "#1E293B",
        cardBorder: "#334155",
        divider: "#334155",
        text: "#F1F5F9",
        sub: "#94A3B8",
      }
    : {
        bg: "#F8FAFC",
        bar: "rgba(255,255,255,0.9)",
        card: "#FFFFFF",
        cardBorder: "#E2E8F0",
        divider: "#E2E8F0",
        text: "#1E293B",
        sub: "#64748B",
      };
}

function StoryRing({
  viewed,
  children,
}: {
  viewed: boolean;
  children: React.ReactNode;
}) {
  if (viewed) {
    return (
      <View style={[storyRingStyles.wrap, { borderColor: "#CBD5E1" }]}>
        {children}
      </View>
    );
  }
  return (
    <LinearGradient
      colors={["#4F46E5", "#8B5CF6", "#06B6D4"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={storyRingStyles.gradientWrap}
    >
      <View style={storyRingStyles.innerWhite}>{children}</View>
    </LinearGradient>
  );
}

const storyRingStyles = StyleSheet.create({
  wrap: {
    padding: 2.5,
    borderRadius: 999,
    borderWidth: 2,
  },
  gradientWrap: {
    padding: 2.5,
    borderRadius: 999,
  },
  innerWhite: {
    backgroundColor: "#fff",
    borderRadius: 999,
    padding: 0,
  },
});

function Verified() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="#4F46E5">
      <Path d="M12 2l2.4 2.2 3.2-.6 1 3.1 3.1 1-.6 3.2L23 12l-2.2 2.4.6 3.2-3.1 1-1 3.1-3.2-.6L12 23l-2.4-2.2-3.2.6-1-3.1-3.1-1 .6-3.2L1 12l2.2-2.4-.6-3.2 3.1-1 1-3.1 3.2.6z" />
      <Path
        d="M8.5 12.5l2.2 2.2 4.8-4.8"
        stroke="#fff"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

type PostState = { liked: boolean; bookmarked: boolean; likes: number };

export default function HomeScreen() {
  const dark = false;
  const th = useTheme(dark);
  const [postStates, setPostStates] = useState<PostState[]>(
    initialPosts.map((p: any) => ({
      liked: p.liked,
      bookmarked: p.bookmarked,
      likes: p.likes,
    })),
  );

  const toggleLike = (i: number) => {
    setPostStates((prev) =>
      prev.map((s: PostState, idx: number) =>
        idx === i
          ? {
              ...s,
              liked: !s.liked,
              likes: s.liked ? s.likes - 1 : s.likes + 1,
            }
          : s,
      ),
    );
  };

  const toggleBookmark = (i: number) => {
    setPostStates((prev) =>
      prev.map((s: PostState, idx: number) =>
        idx === i ? { ...s, bookmarked: !s.bookmarked } : s,
      ),
    );
  };

  return (
    <ScrollView
      style={{ backgroundColor: th.bg, flex: 1 }}
      contentContainerStyle={{ paddingBottom: 96 }}
    >
      {/* App bar */}
      <View
        style={[
          styles.appBar,
          { backgroundColor: th.bar, borderBottomColor: th.divider },
        ]}
      >
        <View style={styles.appBarRow}>
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <Text style={styles.brandIndigo}>Campus</Text>
            <Text style={[styles.brandDark, { color: th.text }]}>Connect</Text>
          </View>
          <View style={styles.appBarActions}>
            <TouchableOpacity>
              <Svg
                width={22}
                height={22}
                viewBox="0 0 24 24"
                fill="none"
                stroke={th.sub}
                strokeWidth={2}
                strokeLinecap="round"
              >
                <Circle cx={11} cy={11} r={8} />
                <Line x1={21} y1={21} x2="16.65" y2="16.65" />
              </Svg>
            </TouchableOpacity>
            <TouchableOpacity style={{ position: "relative" }}>
              <Svg
                width={22}
                height={22}
                viewBox="0 0 24 24"
                fill="none"
                stroke={th.sub}
                strokeWidth={2}
                strokeLinecap="round"
              >
                <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </Svg>
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop",
                }}
                style={styles.avatarSmall}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Stories */}
      <View
        style={[
          styles.storiesWrap,
          {
            backgroundColor: dark ? "rgba(30,41,59,0.4)" : "#fff",
            borderBottomColor: th.divider,
          },
        ]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16 }}
        >
          {stories.map((s: any) => (
            <TouchableOpacity
              key={s.id}
              style={styles.storyItem}
              activeOpacity={0.8}
            >
              <StoryRing viewed={s.viewed || false}>
                <View>
                  <Image
                    source={{ uri: s.avatar }}
                    style={styles.storyAvatar}
                  />
                  {s.isYou && (
                    <LinearGradient
                      colors={["#4F46E5", "#8B5CF6"]}
                      style={styles.addStoryBadge}
                    >
                      <Svg
                        width={9}
                        height={9}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#fff"
                        strokeWidth={3}
                        strokeLinecap="round"
                      >
                        <Line x1={12} y1={5} x2={12} y2={19} />
                        <Line x1={5} y1={12} x2={19} y2={12} />
                      </Svg>
                    </LinearGradient>
                  )}
                </View>
              </StoryRing>
              <Text
                numberOfLines={1}
                style={[styles.storyName, { color: th.sub }]}
              >
                {s.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Campus News Banner */}
      <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
        <TouchableOpacity activeOpacity={0.9} style={styles.newsBanner}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=200&fit=crop",
            }}
            style={StyleSheet.absoluteFillObject as any}
            resizeMode="cover"
          />
          <LinearGradient
            colors={[
              "rgba(49,46,129,0.9)",
              "rgba(49,46,129,0.7)",
              "transparent",
            ]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.newsContent}>
            <Text style={styles.newsTag}>📰 CAMPUS NEWS</Text>
            <Text style={styles.newsTitle}>
              Google & Amazon open intern applications
            </Text>
            <Text style={styles.newsCta}>Tap to read more →</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Feed */}
      <View style={{ paddingHorizontal: 16, paddingTop: 16, gap: 12 }}>
        {initialPosts.map((post: any, i: number) => (
          <View
            key={post.id}
            style={[
              styles.card,
              { backgroundColor: th.card, borderColor: th.cardBorder },
            ]}
          >
            {/* Header */}
            <View style={styles.postHeader}>
              <View style={styles.postAvatarRing}>
                <Image
                  source={{ uri: post.user.avatar }}
                  style={styles.postAvatar}
                />
              </View>
              <View style={{ flex: 1 }}>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Text style={[styles.postUserName, { color: th.text }]}>
                    {post.user.name}
                  </Text>
                  {post.user.verified && <Verified />}
                </View>
                <Text style={[styles.postMeta, { color: th.sub }]}>
                  {post.user.college} · {post.user.dept} · {post.time}
                </Text>
              </View>
              <TouchableOpacity>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill={th.sub}>
                  <Circle cx={12} cy={5} r={1.5} />
                  <Circle cx={12} cy={12} r={1.5} />
                  <Circle cx={12} cy={19} r={1.5} />
                </Svg>
              </TouchableOpacity>
            </View>

            {/* Caption */}
            <Text style={[styles.postContent, { color: th.text }]}>
              {post.content}
            </Text>

            {/* Tags */}
            <View style={styles.tagsRow}>
              {post.tags.map((tag: string) => (
                <Text key={tag} style={styles.tag}>
                  {tag}
                </Text>
              ))}
            </View>

            {/* Image */}
            {post.image && (
              <View style={styles.postImageWrap}>
                <Image
                  source={{ uri: post.image }}
                  style={styles.postImage}
                  resizeMode="cover"
                />
              </View>
            )}

            {/* Stats bar */}
            <View style={styles.statsBar}>
              <Text style={[styles.statsText, { color: th.sub }]}>
                {postStates[i].likes.toLocaleString()} likes
              </Text>
              <Text style={[styles.statsText, { color: th.sub }]}>·</Text>
              <Text style={[styles.statsText, { color: th.sub }]}>
                {post.comments} comments
              </Text>
              <Text style={[styles.statsText, { color: th.sub }]}>·</Text>
              <Text style={[styles.statsText, { color: th.sub }]}>
                {post.views.toLocaleString()} views
              </Text>
            </View>

            {/* Actions */}
            <View style={[styles.actionsRow, { borderTopColor: th.divider }]}>
              <View style={styles.actionsLeft}>
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => toggleLike(i)}
                >
                  <Svg
                    width={21}
                    height={21}
                    viewBox="0 0 24 24"
                    fill={postStates[i].liked ? "#EF4444" : "none"}
                    stroke={postStates[i].liked ? "#EF4444" : th.sub}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </Svg>
                  <Text
                    style={[
                      styles.actionText,
                      { color: postStates[i].liked ? "#EF4444" : th.sub },
                    ]}
                  >
                    {postStates[i].likes.toLocaleString()}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn}>
                  <Svg
                    width={21}
                    height={21}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={th.sub}
                    strokeWidth={2}
                    strokeLinecap="round"
                  >
                    <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </Svg>
                  <Text style={[styles.actionText, { color: th.sub }]}>
                    {post.comments}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn}>
                  <Svg
                    width={21}
                    height={21}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={th.sub}
                    strokeWidth={2}
                    strokeLinecap="round"
                  >
                    <Circle cx={18} cy={5} r={3} />
                    <Circle cx={6} cy={12} r={3} />
                    <Circle cx={18} cy={19} r={3} />
                    <Line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <Line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </Svg>
                  <Text style={[styles.actionText, { color: th.sub }]}>
                    {post.shares}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => toggleBookmark(i)}>
                <Svg
                  width={21}
                  height={21}
                  viewBox="0 0 24 24"
                  fill={postStates[i].bookmarked ? "#4F46E5" : "none"}
                  stroke={postStates[i].bookmarked ? "#4F46E5" : th.sub}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <Path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </Svg>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  appBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  appBarRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandIndigo: {
    color: "#4F46E5",
    fontWeight: "900",
    fontSize: 20,
    letterSpacing: -0.3,
  },
  brandDark: {
    fontWeight: "900",
    fontSize: 20,
    letterSpacing: -0.3,
  },
  appBarActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  notifDot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
    borderWidth: 1,
    borderColor: "#fff",
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#4F46E5",
  },
  storiesWrap: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  storyItem: {
    alignItems: "center",
    gap: 6,
  },
  storyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2.5,
    borderColor: "#fff",
  },
  addStoryBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  storyName: {
    fontSize: 10,
    fontWeight: "600",
    maxWidth: 58,
  },
  newsBanner: {
    height: 120,
    borderRadius: 24,
    overflow: "hidden",
    justifyContent: "center",
  },
  newsContent: {
    paddingLeft: 20,
  },
  newsTag: {
    fontSize: 11,
    backgroundColor: "#22D3EE",
    color: "#0F172A",
    fontWeight: "900",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    alignSelf: "flex-start",
    overflow: "hidden",
  },
  newsTitle: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
    marginTop: 6,
    maxWidth: 190,
    lineHeight: 20,
  },
  newsCta: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginTop: 2,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  postAvatarRing: {
    padding: 2.5,
    borderRadius: 999,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  postUserName: {
    fontWeight: "700",
    fontSize: 14,
  },
  postMeta: {
    fontSize: 12,
    marginTop: 1,
  },
  postContent: {
    paddingHorizontal: 16,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  tagsRow: {
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    color: "#6366F1",
    fontSize: 12,
    fontWeight: "600",
  },
  postImageWrap: {
    marginHorizontal: 16,
    marginBottom: 12,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#E2E8F0",
  },
  postImage: {
    width: "100%",
    height: "100%",
  },
  statsBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  statsText: {
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    marginTop: 4,
  },
  actionsLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
