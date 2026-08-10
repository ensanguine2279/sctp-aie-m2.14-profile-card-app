import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.name}>Ng Kar How</Text>
        <Text style={styles.bio}>Aspiring mobile developer</Text>
        <Text style={styles.location}>Singapore</Text>
      </View>

      <Text style={styles.counterText}>Likes: {likes}</Text>

      <Text style={styles.message}>
        {likes === 0 ? "Be the first to like this!" : "Thanks for the love!"}
      </Text>

      <View style={styles.buttonRow}>
        <Button
          title={likes > 0 ? "Liked!" : "Like"}
          onPress={() => setLikes((prev) => prev + 1)}
        />
        <Button title="Reset" onPress={() => setLikes(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 24,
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
  counterText: {
    fontSize: 18,
    marginBottom: 16,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 16,
  },
  message: {
    fontSize: 14,
    color: "#555555",
    marginBottom: 16,
    fontStyle: "italic",
  },
});
