import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, Text, Button } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import InstagramLiveOverlay from "../components/liveoverlay";
import { useIsFocused } from "@react-navigation/native"; // ⬅ pause when not visible
import { Dimensions, Platform } from "react-native";

const { width, height } = Dimensions.get("window");
// import Button from '../components/button';

const x = require("../assets/icons/xer.jpg");

export default function LiveSimScreen({ navigation, route }) {
  const { username, profilePic } = route.params;
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const isFocused = useIsFocused(); //         tell CameraView to sleep

  const [isSmallScreen] = useState(width <= 390 || height <= 844);

  const dstyling = {
    false: {
      width: 390,
      height: 42,
      textAlign: "center",
    },

    true: {
      width: 364,
      height: 39.8,
      textAlign: "center",
    },
  };

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  function exitLiveStream() {
    navigation.navigate("Configure your livestream");
  }

  useEffect(() => {
    console.log("small screen", isSmallScreen);
  }, []);

  if (!permission || !permission.granted) {
    return (
      <View style={{ flex: 1, backgroundColor: "black" }}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "white" }}>
            Camera permission is required to use this feature.
          </Text>
          <Button onPress={requestPermission} title="Grant Permission" />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "black", alignItems: "center" }}>
      <View style={styles.blackTop}></View>

      <CameraView
        style={styles.camera}
        facing={facing}
        videoStabilizationMode="off"
        videoQuality="720p"
      >
        <View style={styles.overlay}>
          <InstagramLiveOverlay
            onFlipCamera={toggleCameraFacing}
            onExit={exitLiveStream}
            username={username}
            profilePicURI={profilePic}
          />
        </View>
      </CameraView>

      <View style={styles.blackBottom}>
        <Image
          source={x}
          style={[styles.xStyle, dstyling[String(isSmallScreen)]]}
        />
      </View>

      {/* <View style={styles.blackBottom}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <Image source={commentBox} style={{ width: 430, height: 20, marginRight: 10 }} />
              <Image source={commentIcons} style={{ width:430, height: 30 }} />
          </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "trasparent",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 50,
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  camera: {
    flex: 1,
    width: "98%",
    borderRadius: 12,
    alignSelf: "center",
    overflow: "hidden",
  },
  blackTop: {
    height: 45,
    marginTop: 10,
  },

  blackBottom: {
    padding: 15,
    height: 115,
    flexDirection: "row",
    alignItems: "flex-start",
    verticalAlign: "middle",
    justifyContent: "center",
    backgroundColor: "black",
  },
  xStyle: {},
});
