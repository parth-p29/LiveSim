import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

import LiveBadge     from './livebadge';
import Comment       from './comment';
import AnimatedHeart from './animatedheart';

import usersJson    from '../assets/users/users.json';
import commentsJson from '../assets/users/comments.json';

/* ---------- assets ---------- */
const userAvatar = require('../assets/users/apic.jpg');
const eyeIcon    = require('../assets/icons/i.png');
const downArrow  = require('../assets/icons/dow.png');

const AVATARS = [
  require('../assets/users/ap5.jpg'),
  require('../assets/users/ap6.jpg'),
  require('../assets/users/apic.jpg'),
  require('../assets/users/kp10.jpg'),
  require('../assets/users/kp11.jpg'),
  require('../assets/users/kp13.jpg'),
  require('../assets/users/kp14.jpg'),
];

/* action icons */
const exit   = require('../assets/icons/exit.png');
const photos = require('../assets/icons/photos.png');
const mic    = require('../assets/icons/mic.png');
const video  = require('../assets/icons/video.png');
const flip   = require('../assets/icons/flip.png');
const filter = require('../assets/icons/filter.png');

/* ---------- main component ---------- */
export default function InstagramLiveOverlay({ onFlipCamera, onExit }) {
  /* users + comments pool */
  const userArray  = Object.values(usersJson);
  const allComments = [
    ...commentsJson.funny,
    ...commentsJson.intro,
    ...commentsJson.random,
    ...commentsJson.common,
  ];

  /* state: comments & follower count */
  const [comments, setComments] = useState([
    { username: 'dark_emeralds', profile_pic: AVATARS[4], text: 'Good Morning!!!' },
    { username: 'hey_sarah2002', profile_pic: AVATARS[5], text: 'bought a badge 💖💖' },
  ]);

  const [user, setUserAvatar] = useState({
    dark_emeralds: AVATARS[4],
    hey_sarah2002: AVATARS[5],
  });

  const [followers, setFollowers] = useState(53);
  const [followDisplay, setFollowDisplay] = useState('53');

  /* tap anywhere to bump follower count */
  const handleScreenTap = () => {
    const inc = Math.floor(Math.random() * 500) + 1;
    const next = followers + inc;
    setFollowers(next);

    if (next >= 1_000_000)       setFollowDisplay(`${(next / 1_000_000).toFixed(1)}M`);
    else if (next >= 100_000)    setFollowDisplay(`${(next / 1_000).toFixed(0)}K`);
    else if (next >= 10_000)     setFollowDisplay(`${(next / 1_000).toFixed(1)}K`);
    else if (next >= 1_000)      setFollowDisplay(next.toLocaleString());
    else                         setFollowDisplay(String(next));
  };

  /* auto-add comments every second */
  const scrollViewRef = useRef();
  const userRef = useRef(user); // ✅ 1. Add a ref to hold latest user state

  // ✅ 2. Keep the ref updated whenever user state changes
  useEffect(() => {
    userRef.current = user;
  }, [user]);
  
  useEffect(() => {
    const id = setInterval(() => {
      const { username } = userArray[Math.floor(Math.random() * userArray.length)];
      const text = allComments[Math.floor(Math.random() * allComments.length)];
      let avatar;
  
      // ✅ 3. Use ref instead of stale 'user'
      if (!(username in userRef.current)) {
        console.log(`Adding new user: ${username}`);
        avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  
        // ✅ 4. Update state and ref will get updated by effect
        setUserAvatar(prev => ({ ...prev, [username]: avatar }));
      } else {
        avatar = userRef.current[username] ?? null;
      }
  
      console.log('Current user state:', userRef.current);
  
      setComments(prev => [...prev, { username, profile_pic: avatar, text }]);
    }, 3000);
  
    return () => clearInterval(id);
  }, []);

  /* always scroll to newest comment */
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [comments]);

  /* ---------- floating hearts ---------- */
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    /* density modes */
    const MODES = [
      { interval:  80,  batch: 1, duration: 60000 }, // heavy  60 s
      { interval: 250,  batch: 1, duration: 30000 }, // medium 30 s
      { interval: 600,  batch: 1, duration: 10000 }, // light  10 s
      { interval:1000,  batch: 1, duration:  8000 }, // low     8 s
    ];

    const spawnHeart = () => {
      const id = Date.now() + Math.random();
      setHearts(prev => [...prev, id]);
      setTimeout(() => setHearts(prev => prev.filter(h => h !== id)), 3000);
    };

    let mode = 0;
    let spawnTimer, modeTimer;

    const startSpawning = () => {
      const { interval, batch } = MODES[mode];
      for (let i = 0; i < batch; i++) spawnHeart();
      spawnTimer = setTimeout(startSpawning, interval);
    };

    const switchMode = () => {
      mode = (mode + 1) % MODES.length;
      modeTimer = setTimeout(switchMode, MODES[mode].duration);
    };

    startSpawning();
    switchMode();

    return () => {
      clearTimeout(spawnTimer);
      clearTimeout(modeTimer);
    };
  }, []);

  /* ---------- UI ---------- */
  return (
    <View onPress={handleScreenTap} style={styles.overlayContainer}>
      {/* top bar */}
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
            <Text style={styles.viewerCount}>{followDisplay}</Text>
          </View>

          <View style={styles.userActionContainer}>
            <TouchableOpacity onPress={onExit}><Image source={exit}   style={styles.icons} /></TouchableOpacity>
            <Image source={photos} style={styles.icons} />
            <Image source={mic}    style={styles.icons} />
            <Image source={video}  style={styles.icons} />
            <TouchableOpacity onPress={onFlipCamera}><Image source={flip} style={styles.icons} /></TouchableOpacity>
            <Image source={filter} style={styles.icons} />
          </View>
        </View>
      </View>

      {/* comments */}
      <View style={styles.scrollWrapper}>
        <ScrollView ref={scrollViewRef} style={styles.scrollArea} showsVerticalScrollIndicator={false}>
          {comments.map((c, i) => (
            <Comment key={i} userName={c.username} profilePic={c.profile_pic} userComment={c.text} />
          ))}
        </ScrollView>
      </View>

      {/* floating hearts */}
      <View style={styles.floatingHearts}>
        {hearts.map(id => <AnimatedHeart key={id} />)}
      </View>
    </View>
  );
}

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  overlayContainer: { position: 'absolute', top:0,left:5,right:0,bottom:0, backgroundColor:'transparent' },

  topBar:   { flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', padding:10 },
  userInfo: { flexDirection:'row', alignItems:'center' },
  avatar:   { width:35, height:35, borderRadius:17.5, marginRight:8 },
  username: { color:'#fff', fontWeight:'bold', fontSize:16 },
  downArrow:{ width:20, height:20, marginLeft:3 },
  liveSection:{ flexDirection:'row', alignItems:'flex-start' },

  viewerCountContainer:{ flexDirection:'row', alignItems:'center', padding:7, backgroundColor:'rgba(0,0,0,0.4)', borderRadius:5, marginHorizontal:8 },
  eyeIcon:{ width:17, height:17, marginRight:6 },
  viewerCount:{ color:'#fff', fontWeight:'500', fontSize:12 },

  icons:{ width:40, height:40, tintColor:'#fff', marginVertical:-5, marginBottom:15 },

  scrollWrapper:{ flexDirection:'row', alignItems:'flex-end', height:220, width:'90%', marginTop:190 },
  scrollArea:{ paddingHorizontal:10 },

  floatingHearts:{ position:'absolute', bottom:0, right:10 },
});
