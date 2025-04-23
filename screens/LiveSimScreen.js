import React, { useState } from 'react';
import { View, StyleSheet, Image} from 'react-native';
import { CameraView } from 'expo-camera';
import InstagramLiveOverlay from '../components/liveoverlay';

const x = require('../assets/icons/xer.jpg')


export default function LiveSimScreen({ navigation }) {
    
    const [facing, setFacing] = useState('back');

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    function exitLiveStream() {
        navigation.navigate('Configure Your Live Stream');
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'black', alignItems: 'center'}}>
          <View style={styles.blackTop}></View>
          <CameraView style={styles.camera} facing={facing}>
              <View style={styles.overlay}>
                <InstagramLiveOverlay onFlipCamera={toggleCameraFacing} onExit={exitLiveStream}/>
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
  //old
  // blackBottom: {
  //   height: 115,
  //   backgroundColor: '#05090C',
  //   flexDirection: 'row',
  //   alignItems: 'flex-start',
  //   verticalAlign: 'top',
  //   justifyContent: 'center',
  //   padding: 10
  // },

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
    // width: '100%',
    // height: '100%',
    marginTop: 5,
    width: 430,
    height: 55,
  }
});
