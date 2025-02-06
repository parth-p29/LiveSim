import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

import LiveBadge from './livebadge';
import Comment from './comment';
import AnimatedHeart from './animatedheart';

import usersJson from '../assets/users/users.json';
import commentsJson from '../assets/users/comments.json';

const userAvatar = require('../assets/icons/icon.png');
const eyeIcon = require('../assets/icons/i.png');
const downArrow = require('../assets/icons/dow.png');

// user action icons
const exit = require('../assets/icons/exit.png')
const photos = require('../assets/icons/photos.png')
const mic = require('../assets/icons/mic.png')
const video = require('../assets/icons/video.png')
const flip = require('../assets/icons/flip.png')
const filter = require('../assets/icons/filter.png')

const avatarMap = {};

export default function InstagramLiveOverlay({ onFlipCamera, onExit }) {

  const userArray = Object.values(usersJson); 
  const allComments = [
    ...commentsJson.funny,
    ...commentsJson.intro,
    ...commentsJson.random,
    ...commentsJson.common,
  ];

  const [comments, setComments] = useState([
    { username: 'dark_emeralds', profile_pic: 'u0', text: 'Good Morning!!!' },
    { username: 'hey_sarah2002', profile_pic: 'u1', text: 'bought a badge 💖💖' },
  ]);

  const [followerCount, setFollowerCount] = useState(53);
  const [followValue, setFollowValue] = useState(`${followerCount}`);

  const handleScreenTap = () => {
    // Increase the follower count by 1 each tap

    const increase_value = Math.floor(Math.random() * 500) + 1;
    setFollowerCount(followerCount + increase_value);

    if (followerCount >= 1000 && followerCount < 10000) {
      setFollowValue(followerCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
    }
    else if (followerCount >= 10000 && followerCount < 100000) {
      setFollowValue(`${(followerCount / 1000).toFixed(1)}K`);
    }
    else if (followerCount >= 100000 && followerCount < 1000000) {
      setFollowValue(`${(followerCount / 1000).toFixed(0)}K`);
    }
    else if (followerCount >= 1000000) {
      setFollowValue(`${(followerCount / 1000000).toFixed(1)}M`);
    }
  };

  const scrollViewRef = useRef();

  useEffect(() => {
    const intervalId = setInterval(() => {
      const randomUserIndex = Math.floor(Math.random() * userArray.length);
      const { username, profile_pic } = userArray[randomUserIndex];
      const randomCommentIndex = Math.floor(Math.random() * allComments.length);
      const commentText = allComments[randomCommentIndex];
      const newComment = {
        username,
        profile_pic,
        text: commentText,
      };
      setComments((oldComments) => [...oldComments, newComment]);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    scrollViewRef.current.scrollToEnd({ animated: true });
  }, [comments]);

  return (
    // <TouchableOpacity onPress={handleScreenTap}>
      <TouchableOpacity activeOpacity={1} onPress={handleScreenTap} style={styles.overlayContainer}>
        <View style={styles.topBar}>
          <View style={styles.userInfo}>
            <Image source={userAvatar} style={styles.avatar} />
            <Text style={styles.username}>parth_p29</Text>
            <Image source={downArrow} style={styles.downArrow} />
          </View>
          <View style={styles.liveSection}>
            <LiveBadge />
            <View style={styles.viewerCountContainer}>
              <Image source={eyeIcon} style={styles.eyeIcon} />
              <Text style={styles.viewerCount}>{followValue}</Text>
            </View>
            <View style={styles.userActionContainer}>
              <TouchableOpacity onPress={onExit}>
                <Image source={exit} style={styles.icons} />
              </TouchableOpacity>
              <Image source={photos} style={styles.icons} />
              <Image source={mic} style={styles.icons} />
              <Image source={video} style={styles.icons} />
              <TouchableOpacity onPress={onFlipCamera}>
                <Image source={flip} style={styles.icons} />
              </TouchableOpacity>
              <Image source={filter} style={styles.icons} />
            </View>
          </View>
        </View>

        {/* <View style={styles.scrollWrapper}>
          <ScrollView ref={scrollViewRef} style={styles.scrollArea} showsVerticalScrollIndicator={false}>
            {comments.map((item, idx) => {
              return (
                <Comment key={idx} userName={item.username} userComment={item.text} profilePic={item.profile_pic}/>
              );
            })}
          </ScrollView>
        </View> */}

              {/* SCROLL WRAPPER */}
        <View style={styles.scrollWrapper}>
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollArea}
            showsVerticalScrollIndicator={false}
          >
            {comments.map((item, idx) => (
              <Comment
                key={idx}
                userName={item.username}
                userComment={item.text}
                profilePic={item.profile_pic}
              />
            ))}
          </ScrollView>
        </View>

        {/* <View style={styles.buyBadgeContainer}>
          <Text style={styles.buyBadgeText}>Buy a badge to support youngezee</Text>
          <TouchableOpacity style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Buy</Text>
          </TouchableOpacity>
        </View> */}

        <View style={styles.floatingHearts}>
          <AnimatedHeart />
        </View>
      </TouchableOpacity>
    // </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 5,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 10
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewerCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    verticalAlign: 'middle',
    padding: 7,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: '10%',
    marginRight: 10,
    marginLeft: 8
  },
  eyeIcon: {
    width: 17,
    height: 17,
    borderRadius: 17.5,
    marginRight: 6,
  },
  downArrow: {
    width: 20,
    height: 20,
    color: 'white',
    marginLeft: 3,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginRight: 8,
  },
  username: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dropdownIcon: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 13,
  },
  liveSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    verticalAlign: 'top',
  },
  viewerCount: {
    color: '#fff',
    fontWeight: '500',
    fontFamily: 'Serif',
    fontSize: 12,
  },
  icons: {
    width: 40,
    tintColor: '#ffffff',
    height: 40,
    marginBottom: 15,
    marginVertical: -5
  },

  topOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    zIndex: 2
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: 40,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  scrollWrapper: {
    // A fixed height so ~4 items are visible
    // We'll rely on not clipping (overflow: 'visible') for partial
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 240, 
    width: '90%',
    marginTop: 170,
    overflow:'hidden',
  },

  scrollArea: {
    // If you do not want the ScrollView itself clipping,
    // also set overflow: 'visible' in contentContainerStyle or parent.
    overflow: 'visible',
    paddingHorizontal: 10,
  },

  floatingHearts: {
    position: 'absolute',
    bottom: 0,
    right: 10,
  },
  heart: {
    fontSize: 24,
    marginVertical: 4,
  },
});