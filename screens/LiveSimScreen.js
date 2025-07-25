import React, { useState } from 'react';
import { View, StyleSheet, Image} from 'react-native';
import { CameraView } from 'expo-camera';
import InstagramLiveOverlay from '../components/liveoverlay';
import { useIsFocused } from '@react-navigation/native';   // ⬅ pause when not visible


const x = require('../assets/icons/xer.jpg')


export default function LiveSimScreen({ navigation, route }) {
    const { username, profilePic } = route.params;
    const [facing, setFacing] = useState('back');
    const isFocused = useIsFocused();   //         tell CameraView to sleep

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    function exitLiveStream() {
        navigation.navigate('Configure your livestream');
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'black', alignItems: 'center'}}>
          <View style={styles.blackTop}></View>
          <CameraView 
            style={styles.camera} 
            facing={facing}
            isActive={isFocused}              // ⬅ sensor off when screen is blurred
            fps={24}                          // ⬅ 24 fps preview
            videoStabilizationMode="off"      // ⬅ save ISP cycles
            videoQuality="720p"               // ⬅ 1280 × 720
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
            <Image source={x} style={styles.xStyle} />
          </View>
        </View> 
    );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '97%',
    borderRadius: 20
  },
  blackTop: {
    height: 45,
    backgroundColor: 'transparent',
  },

  blackBottom: {
    height: 115,
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'flex-start',
    verticalAlign: 'top',
    justifyContent: 'center',
    paddingTop: 10
  },
  xStyle: {
    marginTop: 5,
    width: 430,
    height: 55,
  }
});
