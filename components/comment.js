import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';

/* show the entire row only after the avatar finishes loading */
function Comment({ userName, profilePic, userComment }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const onAvatarLoaded = () => {
    Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={[styles.row, { opacity }]}>
      <Image source={{ uri: profilePic }} style={styles.pfp} onLoadEnd={onAvatarLoaded} />

      <View style={styles.textContainer}>
        <Text style={styles.name}>{userName}</Text>
        <Text style={styles.comment}>{userComment}</Text>
      </View>
    </Animated.View>
  );
}

export default React.memo(Comment);

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  row: { flexDirection:'row', marginVertical:3, alignItems:'center' },

  pfp: { width:30, height:30, borderRadius:15, marginRight:8 },

  textContainer: { flexShrink:1, width:'78%' },
  name:    { fontWeight:'bold', color:'#fff' },
  comment: { color:'#fff', fontSize:14, marginVertical:2 },
});
