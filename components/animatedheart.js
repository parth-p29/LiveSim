import React, { useEffect, useRef } from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import { TouchableOpacity, Dimensions, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const emojis = ['❤️', '❤️', '❤️','❤️','❤️','❤️','❤️','💯', '🔥', '😭']

const AnimatedHeart = () => {
  /* ───────── unique path parameters (one-time per heart) ───────── */
  const amplitude = useRef((4 + Math.random() * 6) * (Math.random() < 0.5 ? -1 : 1)).current; // ±4-10 px
  const cycles    = useRef(1 + Math.random()).current;                                         // 1-2 sine cycles
  const BASE_X    = -20;   // every heart starts at exactly the same X (column)

  const [emoji, setEmoji] = React.useState(emojis[Math.floor(Math.random() * emojis.length)]);

  // change the emoji every emojii render
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
  //   }, 7000); // change emoji every second

  //   return () => clearInterval(interval);
  // }, []);

  /* ───────── vertical travel ───────── */
  const TRAVEL = SCREEN_HEIGHT * 0.5;
  const y = useSharedValue(0);

  const animate = () => {
    y.value = withTiming(-TRAVEL, { duration: 5000 });
  };
  useEffect(animate, []);

  /* ───────── animated style ───────── */
  const animatedStyle = useAnimatedStyle(() => {
    const progress = -y.value / TRAVEL;          
    const translateX = BASE_X + amplitude * Math.sin(progress * Math.PI * 2 * cycles);
    const opacity = progress < 0.55 ? 1 - (progress / 0.55) : 0;

    return {
      transform: [{ translateY: y.value }, { translateX }],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.heart, animatedStyle]}>
      {/* <TouchableOpacity activeOpacity={0.8}> */}
        {/* <Icon name="heart" color="#ffffff" size={25} /> */}
        <Text style={{ color: '#ffffff', fontSize: 25 }}>{emoji}</Text>
      {/* </TouchableOpacity> */}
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
