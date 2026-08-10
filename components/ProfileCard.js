// ProfileCard.js
import { Button, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";

export default function ProfileCard({
  name,
  bio,
  location,
  likes,
  isLiked,
  onLike,
  onReset,
}) {
  const [isAutoLiking, setIsAutoLiking] = useState(false);

  // Log the like count to the console whenever `likes` changes
  useEffect(() => {
    console.log(`Like count for ${name} changed to: ${likes}`);
  }, [likes]);

  // Handle auto-like interval
  useEffect(() => {
    if (!isAutoLiking) return;

    const interval = setInterval(() => {
      onLike();
    }, 1000);

    // Cleanup interval when auto-liking stops or component unmounts
    return () => clearInterval(interval);
  }, [isAutoLiking, onLike]);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.bio}>{bio}</Text>
        <Text style={styles.location}>{location}</Text>
      </View>

      <View style={styles.counterRow}>
        <Text style={styles.counterText}>Likes: {likes}</Text>
        <Text style={styles.heart}>{isLiked ? "♥" : "♡"}</Text>
      </View>

      <Text style={styles.message}>
        {likes === 0 ? "Be the first to like this!" : "Thanks for the love!"}
      </Text>

      <View style={styles.buttonRow}>
        <Button title={likes > 0 ? "Liked!" : "Like"} onPress={onLike} />
        {/* Toggle auto-like functionality */}
        <Button
          title={isAutoLiking ? "Stop" : "Start Auto-Like"}
          onPress={() => setIsAutoLiking((prev) => !prev)}
        />
        <Button title="Reset" onPress={onReset} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  cardContainer: {
    alignItems: "center",
    marginBottom: 24,
    width: "85%",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
    width: "100%",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    color: "#666666",
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: "#888888",
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  counterText: {
    fontSize: 18,
    fontWeight: "600",
  },
  heart: {
    fontSize: 20,
    color: "#e74c3c",
  },
  message: {
    fontSize: 14,
    color: "#555555",
    marginBottom: 12,
    fontStyle: "italic",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 16,
  },
});
