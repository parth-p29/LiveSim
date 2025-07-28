import React, { useState, useRef } from "react";
import { View, Text, Image, StyleSheet, Animated } from "react-native";

import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

/* show the entire row only after the avatar finishes loading */
function Comment({ userName, profilePic, userComment }) {

  const [isSmallScreen] = useState(width <= 390 || height <= 844)


  const dstyling = {
      false: {
        flexShrink: 1, 
        width: "73%"
    },

      true: {
        flexShrink: 1, 
        width: "65%"
        //width: "78%"
    },
  }

  const opacity = useRef(new Animated.Value(0)).current;
  const onAvatarLoaded = () => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[styles.row, { opacity }]}>
      <Image
        source={{ uri: profilePic }}
        style={styles.pfp}
        onLoadEnd={onAvatarLoaded}
      />

      <View style={dstyling[isSmallScreen]}>
        <Text style={styles.name}>{userName}</Text>
        <Text style={styles.comment}>{userComment}</Text>
      </View>
    </Animated.View>
  );
}

export default React.memo(Comment);

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  row: { flexDirection: "row", marginVertical: 3, alignItems: "center" },

  pfp: { width: 30, height: 30, borderRadius: 15, marginRight: 8 },

  textContainer: { flexShrink: 1, width: "78%" },
  name: { fontWeight: "bold", color: "#fff" },
  comment: { color: "#fff", fontSize: 14, marginVertical: 2 },
});
