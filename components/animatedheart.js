// import React, { useEffect, useRef } from "react";
// import { Dimensions, StyleSheet, Text } from "react-native";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
// } from "react-native-reanimated";

// const { height: SCREEN_HEIGHT } = Dimensions.get("window");
// const ANIMATION_DURATION = 5000; // 5 seconds to reach halfway up
// const emojis = ["❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "❤️", "💯", "🔥", "😭"];

// export default function AnimatedHeart() {
//   // unique sway parameters
//   const amplitude = useRef(
//     (4 + Math.random() * 6) * (Math.random() < 0.5 ? -1 : 1)
//   ).current; // ±4–10px
//   const cycles = useRef(1 + Math.random()).current; // 1–2 sine cycles
//   const BASE_X = -20;

//   const [emoji] = React.useState(
//     emojis[Math.floor(Math.random() * emojis.length)]
//   );

//   // vertical travel is half the screen
//   const TRAVEL = SCREEN_HEIGHT * 0.25;
//   const y = useSharedValue(0);

//   // kick off the float
//   useEffect(() => {
//     y.value = withTiming(-TRAVEL, { duration: ANIMATION_DURATION });
//   }, []);

//   // build animated style
//   const animatedStyle = useAnimatedStyle(() => {
//     const progress = -y.value / TRAVEL; // 0 → 1 over the journey
//     const translateX =
//       BASE_X + amplitude * Math.sin(progress * Math.PI * 2 * cycles);

//     // fade linearly as we go
//     const opacity = 1 - progress;

//     return {
//       transform: [{ translateY: y.value }, { translateX }],
//       opacity,
//     };
//   });

//   return (
//     <Animated.View style={[styles.heart, animatedStyle]}>
//       <Text style={styles.text}>{emoji}</Text>
//     </Animated.View>
//   );
// }

// const styles = StyleSheet.create({
//   heart: {
//     position: "absolute",
//     bottom: 5,
//     right: -17,
//   },
//   text: {
//     color: "#fff",
//     fontSize: 19,
//   },
// });

import React, { useEffect, useRef } from "react";
import { Dimensions, StyleSheet, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const ANIMATION_DURATION = 5000; // 5 seconds to reach halfway up
const emojis = [
  "❤️",
  "❤️",
  "❤️",
  "❤️",
  "❤️",
  "❤️",
  "💯",
  "🔥",
  "😭",
];

export default function AnimatedHeart() {
  // 1) pick pattern type once: "sine" or "gauss"
  const pattern = useRef(Math.random() < 0.5 ? "sine" : "gauss").current;

  // 2) sine‑wave params
  const amplitude = useRef(
    (4 + Math.random() * 6) * (Math.random() < 0.5 ? -1 : 1),
  ).current; // ±4–10px
  const cycles = useRef(1 + Math.random()).current; // 1–2 cycles

  // 3) gaussian‑drift params (always drift left)
  const gaussAmp = useRef(-(4 + Math.random() * 6)).current; // −4 to −10px
  const gaussMu = useRef(0.4 + Math.random() * 0.2).current; // center 0.4–0.6
  const gaussSigma = useRef(0.1 + Math.random() * 0.1).current; // width 0.1–0.2

  // 4) shared base X position
  const BASE_X = -20;

  // pick an emoji
  const [emoji] = React.useState(
    emojis[Math.floor(Math.random() * emojis.length)],
  );

  // how far up (quarter‑screen here)
  const TRAVEL = SCREEN_HEIGHT * 0.25;
  const y = useSharedValue(0);

  // start the float
  useEffect(() => {
    y.value = withTiming(-TRAVEL, { duration: ANIMATION_DURATION });
  }, [TRAVEL, y]);

  // build style
  const animatedStyle = useAnimatedStyle(() => {
    const progress = Math.min(Math.max(-y.value / TRAVEL, 0), 1);
    let translateX;

    if (pattern === "sine") {
      translateX =
        BASE_X + amplitude * Math.sin(progress * Math.PI * 2 * cycles);
    } else {
      // gaussian bump: peaks mid‑flight, drifts left
      const gauss = Math.exp(
        -Math.pow(progress - gaussMu, 2) / (2 * gaussSigma * gaussSigma),
      );
      translateX = BASE_X + gaussAmp * gauss;
    }

    return {
      transform: [{ translateY: y.value }, { translateX }],
      opacity: 1 - progress,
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
