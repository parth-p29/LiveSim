// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start pookie bear on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });


// import React, { useState, useEffect } from 'react';
// import { Text, View, StyleSheet } from 'react-native';
// import { Camera } from 'expo-camera';
// import Button from './components/button';

// export default function CameraScreen() {
//     const [hasPermission, setHasPermission] = useState(null);
    
//     useEffect(() => {
//         (async () => {
//             const { status } = await Camera.requestCameraPermissionsAsync();
//             setHasPermission(status === 'granted');
//         })();
//     }, []);

//     if (hasPermission === null) {
//         return <View />;
//     }
//     if (hasPermission === false) {
//         return <Text>No access to camera</Text>;
//     }

//     return (
//         <View style={{ flex: 1 }}>
//             <Camera style={{ flex: 1 }} type={Camera.Constants.Type.back}>
//                 <View>
//                   <Button label="hellooo" />
//                 </View>
//                 {/* Overlay Content */}
//                 <View style={styles.overlay}>
//                     <Text style={styles.text}>Live!</Text>
//                     {/* You can add more overlay components here */}
//                 </View>
//             </Camera>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     overlay: {
//         flex: 1,
//         backgroundColor: 'transparent',
//         flexDirection: 'column',
//         justifyContent: 'flex-end',
//         alignItems: 'center',
//         padding: 20,
//     },
//     text: {
//         fontSize: 30,
//         color: 'white',
//     }
// });


import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingScreen from './screens/LandingScreen';
import ConfigurationScreen from './screens/ConfigurationScreen';
import LiveSimScreen from './screens/LiveSimScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Landing">
        <Stack.Screen name="Landing" options={{ headerShown: false }} component={LandingScreen} />
        <Stack.Screen name="Configure Your Live Stream" component={ConfigurationScreen} />
        <Stack.Screen name="LiveStream" options={{ headerShown: false }} component={LiveSimScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
