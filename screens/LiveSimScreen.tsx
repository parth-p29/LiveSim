import React, { useState } from 'react';
import { View, StyleSheet, Image, Text, Button } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import InstagramLiveOverlay from '../components/liveoverlay';
import { useIsFocused } from '@react-navigation/native';   // ⬅ pause when not visible
// import Button from '../components/button';



const x = require('../assets/icons/xer.jpg')
const commentBox = require('../assets/icons/comment-box.jpg');
const commentIcons = require('../assets/icons/comment-icons.jpg');


export default function LiveSimScreen({ navigation, route }) {
    const { username, profilePic } = route.params;
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    const isFocused = useIsFocused();   //         tell CameraView to sleep

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    function exitLiveStream() {
        navigation.navigate('Configure your livestream');
    }

    if (!permission || !permission.granted) {
        return (
            <View style={{ flex: 1, backgroundColor: 'black' }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'white' }}>Camera permission is required to use this feature.</Text>
                    <Button onPress={requestPermission} title="Grant Permission" /> 
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'black', alignItems: 'center'}}>
          <View style={styles.blackTop}></View>

          <CameraView style={styles.camera} facing={facing} videoStabilizationMode="off" videoQuality="720p">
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
    backgroundColor: 'trasparent',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 10
  },
  camera: {
    flex: 1,
    width: '97%',
    borderRadius: 20
  },
  blackTop: {
    height: 45,
    display: 'flex',
    marginTop: 20,
  },

  blackBottom: {
    padding: 15,
    height: 115,
    flexDirection: 'column',
    alignItems: 'flex-start',
    verticalAlign: 'middle',
    justifyContent: 'center',
    backgroundColor: 'black',
    
  },
  xStyle: {
    width: 390,
    height: 42,
    textAlign: 'center',  }
});
