import React from "react";
import { View, StyleSheet } from "react-native";
import AnimatedHeart from "./animatedheart";

function HeartsBucket({ hearts }) {
  return (
    <View style={styles.wrapper}>
      {hearts.map((id) => (
        <AnimatedHeart key={id} />
      ))}
    </View>
  );
}

export default React.memo(HeartsBucket);

const styles = StyleSheet.create({
  wrapper: { position: "absolute", bottom: 0, right: 10 },
});
