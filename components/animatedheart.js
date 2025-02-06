import React from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import {TouchableOpacity, Dimensions} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
  interpolate,
} from 'react-native-reanimated';

const window = Dimensions.get('window');

const AnimatedHeart = () => {
  const positionY = useSharedValue(0);
  const maxPositionY = Math.ceil(window.height / 0.5) * 0.1;
  const animate = () => {
    positionY.value = withTiming(-maxPositionY, {
      duration: 2000,
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    const yAnimation = interpolate(
      positionY.value,
      [maxPositionY * -1, 0],
      [maxPositionY, 0],
    );

    const xAnimation = interpolate(
      yAnimation,
      [
        0,
        maxPositionY * 0.25,
        maxPositionY * 0.35,
        maxPositionY * 0.45,
        maxPositionY * 0.55,
        maxPositionY * 0.65,
      ],
      [25, -5, 15, -10, 30, 20],
    );

    const opacityAnimation = interpolate(yAnimation, [0, maxPositionY], [1, 0]);

    return {
      transform: [
        {
          translateY: positionY.value,
        },
        {
          translateX: xAnimation,
        },
      ],
      opacity: opacityAnimation,
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity onPress={animate}>
        <Icon name="heart" color={'red'} size={32} />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default AnimatedHeart;