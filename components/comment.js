import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function Comment( {userName, profilePic, userComment}) {

  const pfp = require(`../assets/icons/icon.png`)

  return (
    <View style={styles.commentsContainer}>
      <Image source={pfp} style={styles.pfp} />

      <View style={styles.textContainer}>
        <Text style={styles.commentUser}>{userName}</Text>
        <Text style={styles.comment}>{userComment}</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
    /* ---------------- COMMENTS ---------------- */
    commentsContainer: {
        flexDirection: 'row',
        marginVertical: 3,
        alignItems: 'center',
      },

      comment: {
        color: 'white',
        fontSize: 14,
        marginVertical: 2,
      },

      commentUser: {
        fontWeight: 'bold',
        color: 'white',
      },

      pfp: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginRight: 8,
        alignItems: 'center'
      }
});
