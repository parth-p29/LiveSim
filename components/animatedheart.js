import React, { useEffect, useRef } from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import { TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const AnimatedHeart = () => {
  /* ───────── unique path parameters (one-time per heart) ───────── */
  const amplitude = useRef((4 + Math.random() * 6) * (Math.random() < 0.5 ? -1 : 1)).current; // ±4-10 px
  const cycles    = useRef(1 + Math.random()).current;                                         // 1-2 sine cycles
  const BASE_X    = -20;   // every heart starts at exactly the same X (column)

  /* ───────── vertical travel ───────── */
  const TRAVEL = SCREEN_HEIGHT * 0.5;
  const y = useSharedValue(0);

  const animate = () => {
    y.value = withTiming(-TRAVEL, { duration: 3000 });
  };
  useEffect(animate, []);

  /* ───────── animated style ───────── */
  const animatedStyle = useAnimatedStyle(() => {
    const progress = -y.value / TRAVEL;                        // 0 → 1
    const translateX = BASE_X + amplitude * Math.sin(progress * Math.PI * 2 * cycles);
    const opacity    = 1 - progress;                           // fade over ascent

    return {
      transform: [{ translateY: y.value }, { translateX }],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.heart, animatedStyle]}>
      <TouchableOpacity activeOpacity={0.8} onPress={animate}>
        <Icon name="heart" color="#ffffff" size={25} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  heart: {
    position: 'absolute',
    bottom: 5,
    right: -17,              // every heart spawns at the exact same spot
  },
});

export default AnimatedHeart;
