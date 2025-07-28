import React, { useEffect, useRef } from "react";
import { Dimensions, StyleSheet, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const ANIMATION_DURATION = 5000; // 5 seconds to reach halfway up
const emojis = ["❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "💯", "🔥", "😭"];

export default function AnimatedHeart() {
  // unique sway parameters
  const amplitude = useRef(
    (4 + Math.random() * 6) * (Math.random() < 0.5 ? -1 : 1)
  ).current; // ±4–10px
  const cycles = useRef(1 + Math.random()).current; // 1–2 sine cycles
  const BASE_X = -20;

  const [emoji] = React.useState(
    emojis[Math.floor(Math.random() * emojis.length)]
  );

  // vertical travel is half the screen
  const TRAVEL = SCREEN_HEIGHT * 0.25;
  const y = useSharedValue(0);

  // kick off the float
  useEffect(() => {
    y.value = withTiming(-TRAVEL, { duration: ANIMATION_DURATION });
  }, []);

  // build animated style
  const animatedStyle = useAnimatedStyle(() => {
    const progress = -y.value / TRAVEL; // 0 → 1 over the journey
    const translateX =
      BASE_X + amplitude * Math.sin(progress * Math.PI * 2 * cycles);

    // fade linearly as we go
    const opacity = 1 - progress;

    return {
      transform: [{ translateY: y.value }, { translateX }],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.heart, animatedStyle]}>
      <Text style={styles.text}>{emoji}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heart: {
    position: "absolute",
    bottom: 5,
    right: -17,
  },
  text: {
    color: "#fff",
    fontSize: 19,
  },
});
