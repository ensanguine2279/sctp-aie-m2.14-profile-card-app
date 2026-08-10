// App.js
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import ProfileCard from "./components/ProfileCard";

import { profiles } from "./data/profiles";

export default function App() {
  // Store likes as an object keyed by profile ID, e.g., { 1: 0, 2: 0 }
  const [likes, setLikes] = useState({});

  // Update likes for a specific profile ID
  const handleLike = (profileId) => {
    setLikes((prevLikes) => ({
      ...prevLikes,
      // Increment the like count for the given profile ID, defaulting to 0 if it doesn't exist yet
      [profileId]: (prevLikes[profileId] || 0) + 1,
    }));
  };

  // Reset likes for a specific profile ID
  const handleReset = (profileId) => {
    setLikes((prevLikes) => ({
      ...prevLikes,
      [profileId]: 0,
    }));
  };

  return (
    <View style={styles.screen}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          bio={profile.bio}
          location={profile.location}
          likes={likes[profile.id] || 0}
          onLike={() => handleLike(profile.id)}
          onReset={() => handleReset(profile.id)}
        />
      ))}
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
});
