import React, { useState, useEffect, useRef, useReducer } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { supabase } from "../lib/supabase";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";

import LiveBadge from "./livebadge";
import Comment from "./comment";
import HeartsBucket from "./HeartsBucket";
import AnimatedHeartOrig from "./animatedheart";
import { Dimensions, Platform } from "react-native";

const { width, height } = Dimensions.get("window");
const AnimatedHeart = React.memo(AnimatedHeartOrig);

//  import usersJson    from '../assets/users/users.json';
// import commentsJson from '../assets/users/comments.json';

/* ---------- assets ---------- */
const eyeIcon = require("../assets/icons/i.png");
const downArrow = require("../assets/icons/dow.png");

/* action icons */
const exit = require("../assets/icons/exit.png");
const photos = require("../assets/icons/photos.png");
const mic = require("../assets/icons/mic.png");
const video = require("../assets/icons/video.png");
const flip = require("../assets/icons/flip.png");
const filter = require("../assets/icons/filter.png");

const HEART_ANIMATION_DURATION = 5000; // must match AnimatedHeart’s duration

// const filter = require('../assets')

let cachedImageList = null; // Cache for profile pictures

function getRandomIntExcluding() {
  const exclusions = new Set([73, 74]);
  let num;

  do {
    num = Math.floor(Math.random() * 76); // generates 0 to 75 inclusive
  } while (exclusions.has(num));

  return num;
}

function getRandomProfilePicture() {
  const random_image = `Compressed_${getRandomIntExcluding()}.jpg`;
  console.log("Fetching image:", random_image);
  const { data, error } = supabase.storage
    .from("profile-pics")
    .getPublicUrl(random_image);

  if (error || !data) {
    console.error("Error fetching image list:", error);
    return null;
  }

  img_uri = data.publicUrl;
  return img_uri;
}

/* ---------- main component ---------- */
export default function InstagramLiveOverlay({
  onFlipCamera,
  onExit,
  username,
  profilePicURI,
}) {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const avatarSize = { height: 150, width: 150 };

  const [isSmallScreen] = useState(width <= 390 || height <= 844);

  const dstyling = {
    false: {
      flexDirection: "row",
      alignItems: "flex-end",
      height: 180,
      // marginTop: 170,
      marginTop: 220,
    },

    true: {
      flexDirection: "row",
      alignItems: "flex-end",
      height: 180,
      // marginTop: 170,
      marginTop: 165,
    },
  };

  useEffect(() => {
    if (profilePicURI) {
      downloadImage(profilePicURI);
    }
  }, [profilePicURI]);

  async function downloadImage(path) {
    console.log("Downloading image from path:", path);
    try {
      const { data, error } = await supabase.storage
        .from("avatars")
        .download(path);

      if (error) {
        throw error;
      }
      const fr = new FileReader();
      fr.readAsDataURL(data);
      fr.onload = () => {
        setAvatarUrl(String(fr.result));
      };
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error downloading image: ", error.message);
      }
    }
  }

  // /* users + comments pool */
  // const userArray  = Object.values(usersJson);
  // const allComments = [
  //   ...commentsJson.funny,
  //   ...commentsJson.intro,
  //   ...commentsJson.random,
  //   ...commentsJson.common,
  // ];

  /* state: comments & follower count */
  const [comments, setComments] = useState([]);

  const [user, setUserAvatar] = useState({});

  const [generatedComments, setGeneratedComments] = useState([]);

  const [followers, setFollowers] = useState(53);
  const [followDisplay, setFollowDisplay] = useState("53");

  const FollowerGrowthSimulator = (() => {
    const minFollowerCount = 1000;
    const maxFollowerCount = 10000;
    const period = 20;
    const trendPeriod = 100;
    const noiseLevel = 500;

    let t = 0;
    const step = 0.1;
    const A = (maxFollowerCount - minFollowerCount) / 2;
    const omega = (2 * Math.PI) / period;
    const omegaTrend = (2 * Math.PI) / trendPeriod;
    const base = minFollowerCount; // Start low

    // function gaussianNoise(mean = 0, stdDev = 1) {
    //   const u1 = Math.random();
    //   const u2 = Math.random();
    //   const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    //   return z0 * stdDev + mean;
    // }

    return function getNextFollowerCount() {
      const sinVal = A * Math.sin(omega * t);
      const trendVal = (A / 2) * Math.sin(omegaTrend * t);
      const derivative = A * omega * Math.cos(omega * t);
      const rawNoise = Math.random() * 20;
      const directionalNoise =
        derivative > 0 ? -Math.abs(rawNoise) : Math.abs(rawNoise);

      let followerCount = base + sinVal + trendVal + directionalNoise;
      followerCount = Math.max(minFollowerCount, followerCount);
      t += step;
      return Math.round(followerCount);
    };
  })();

  const renderViewers = (view) => {
    if (view >= 1_000_000)
      setFollowDisplay(`${(view / 1_000_000).toFixed(1)}M`);
    else if (view >= 100_000) setFollowDisplay(`${(view / 1_000).toFixed(0)}K`);
    else if (view >= 10_000) setFollowDisplay(`${(view / 1_000).toFixed(1)}K`);
    else if (view >= 1_000) setFollowDisplay(view.toLocaleString());
    else setFollowDisplay(String(view));
  };

  /* tap anywhere to bump follower count */
  const handleScreenTap = () => {
    const inc = Math.floor(Math.random() * 500) + 1;
    const next = followers + inc;
    setFollowers(next);
    renderViewers();
  };

  const getCommentList = async () => {
    console.log("Fetching comment list from oarthhhasd");
    const response = await fetch(
      "https://vusfp4bcmmrdno3d6ycuqchpri0sgtvx.lambda-url.us-east-2.on.aws/",
    );

    console.log("Fetched list");

    if (!response.ok) {
      console.error("Error fetching comment list:", response.status);
      return [];
    }

    const commentList = await response.json();
    console.log("Fetched data");

    return commentList["comments"];
  };

  // /* auto-add comments every second */
  const scrollViewRef = useRef();
  const userRef = useRef(user); // ✅ 1. Add a ref to hold latest user state

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  useEffect(() => {
    console.log("Fetching comments from server");
    const fetchComments = async () => {
      const generatedComments = await getCommentList();
      console.log("Generated comments");
      setGeneratedComments(generatedComments);
      console.log("Set generated comments");
    };

    fetchComments();
  }, []);

  const commentRef = useRef(0); // ✅ 2. Use a ref to hold the latest comment state

  useEffect(() => {
    if (generatedComments.length === 0) {
      console.log("No comments to display");
      return;
    }

    const id = setInterval(() => {
      const { comment, profile_pic_url, username } =
        generatedComments[commentRef.current];

      if (!comment) {
        console.log("No more comments to display");
        clearInterval(id);
        return;
      }
      //       const text = allComments[Math.floor(Math.random() * allComments.length)];
      // let avatar;

      // // ✅ 3. Use ref instead of stale 'user'
      // if (!(username in userRef.current)) {
      //   //avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
      //   avatar = getRandomProfilePicture(); // Fetch a random profile picture

      //   // ✅ 4. Update state and ref will get updated by effect
      //   setUserAvatar(prev => ({ ...prev, [username]: avatar }));
      // } else {
      //   avatar = userRef.current[username] ?? null;
      // }

      setComments((prev) => [
        ...prev,
        { username: username, profile_pic: profile_pic_url, text: comment },
      ]);

      commentRef.current += 1; // Increment the comment index
      if (commentRef.current >= generatedComments.length) {
        console.log("Reached the end of generated comments");
        commentRef.current = 0; // Reset to loop through comments again
      }
    }, 3000);

    return () => clearInterval(id);
  }, [generatedComments]);

  /* always scroll to newest comment */
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [comments]);

  //

  // /* ---------- floating hearts ---------- */
  const MAX_HEARTS = 40; // never keep more than this
  // const [hearts, setHearts] = useState([]);

  const heartsRef = useRef([]);
  const [, bump] = useReducer((x) => x + 1, 0); // cheap “force re-render”

  function addHeart(id) {
    const list = heartsRef.current;
    list.push(id);
    if (list.length > MAX_HEARTS) list.shift(); // trim oldest
    //bump()
  }

  function removeHeart(id) {
    heartsRef.current = heartsRef.current.filter((h) => h !== id);
  }

  // only re-render at most every 500 ms
  const throttle = (() => {
    let t = 0;
    return () => {
      const now = Date.now();
      if (now - t > 500) {
        t = now;
        bump();
      }
    };
  })();

  useEffect(() => {
    /* density modes */
    const MODES = [
      // { interval: 150,  batch: 1, duration: 45000 }, // heavy 45 s, but slower
      // { interval:  80,  batch: 1, duration: 60000 }, // heavy  60 s
      { interval: 300, batch: 1, duration: 45000 },
      { interval: 450, batch: 1, duration: 30000 }, // medium 30 s
      { interval: 600, batch: 1, duration: 10000 }, // light  10 s
      { interval: 1000, batch: 1, duration: 8000 }, // low       8 s
    ];

    const spawnHeart = () => {
      const id = Date.now() + Math.random();
      addHeart(id);
      //throttle();                  // re-render at most twice a second
      //setTimeout(() => { removeHeart(id); throttle(); }, 3000);
      setTimeout(() => {
        removeHeart(id);
        bump();
      }, HEART_ANIMATION_DURATION);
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

  //

  // Viewer growth logic
  useEffect(() => {
    let timeoutId;

    const updateFollowers = () => {
      const newFollowerAmount = FollowerGrowthSimulator();
      setFollowers(newFollowerAmount);
      renderViewers(newFollowerAmount);

      const delay = Math.floor(Math.random() * (30000 - 10000 + 1)) + 10000;
      timeoutId = setTimeout(updateFollowers, delay);
    };

    updateFollowers();

    return () => clearTimeout(timeoutId);
  }, []);

  /* ---------- UI ---------- */
  return (
    <View onPress={handleScreenTap} style={styles.overlayContainer}>
      {/* top bar */}
      <View style={styles.topBar}>
        <View style={styles.userInfo}>
          {avatarUrl ? (
            <Image
              source={{ uri: avatarUrl }}
              accessibilityLabel="Avatar"
              style={[avatarSize, styles.avatar, styles.image]}
            />
          ) : (
            <View style={[avatarSize, styles.avatar, styles.noImage]}></View>
          )}
          <Text style={styles.username}>{username}</Text>
          <Image source={downArrow} style={styles.downArrow} />
        </View>

        <View style={styles.liveSection}>
          <LiveBadge />
          <View style={styles.viewerCountContainer}>
            <Image source={eyeIcon} style={styles.eyeIcon} />
            <Text style={styles.viewerCount}>{followDisplay}</Text>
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

      {/* old comments */}
      {/* <View style={styles.scrollWrapper}>
        <ScrollView ref={scrollViewRef} style={styles.scrollArea} showsVerticalScrollIndicator={false}>
          {comments.map((c, i) => (
            <Comment key={i} userName={c.username} profilePic={c.profile_pic} userComment={c.text} />
          ))}
        </ScrollView>
      </View> */}

      {/* comments with top‐fade mask */}
      <View style={dstyling[isSmallScreen]}>
        <MaskedView
          style={{ flex: 1 }}
          maskElement={
            <LinearGradient
              // transparent at 0% → hides content
              // opaque by 10% → shows content
              // stays opaque thereafter
              colors={["rgba(0,0,0,0)", "rgba(0,0,0,1)", "rgba(0,0,0,1)"]}
              locations={[0, 0.11, 1]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={{ flex: 1 }}
            />
          }
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollArea}
            showsVerticalScrollIndicator={false}
          >
            {comments.map((c, i) => (
              <Comment
                key={i}
                userName={c.username}
                profilePic={c.profile_pic}
                userComment={c.text}
              />
            ))}
          </ScrollView>
        </MaskedView>
      </View>

      {/* floating hearts */}
      <View style={styles.floatingHearts}>
        {/* {hearts.map(id => <AnimatedHeart key={id} />)} */}
        <HeartsBucket hearts={heartsRef.current} />
      </View>
    </View>
  );
}

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  overlayContainer: {
    position: "absolute",
    top: 0,
    left: 5,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 10,
  },
  userInfo: { flexDirection: "row", alignItems: "center", marginRight: 10 },
  avatar: { width: 35, height: 35, borderRadius: 17.5, marginRight: 8 },
  username: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  downArrow: { width: 20, height: 20, marginLeft: 3 },
  liveSection: { flexDirection: "row", alignItems: "flex-start" },

  viewerCountContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 7,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 5,
    marginHorizontal: 8,
  },
  eyeIcon: { width: 17, height: 17, marginRight: 6 },
  viewerCount: { color: "#fff", fontWeight: "500", fontSize: 12 },

  icons: {
    width: 40,
    height: 40,
    tintColor: "#fff",
    marginVertical: -5,
    marginBottom: 15,
  },

  scrollWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 180,
    // marginTop: 170,
    marginTop: 220,
  },
  scrollArea: { paddingHorizontal: 10 },

  floatingHearts: { position: "absolute", bottom: 0, right: 10 },
});
