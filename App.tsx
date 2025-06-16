// import * as React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LandingScreen from './screens/LandingScreen';
// import ConfigurationScreen from './screens/ConfigurationScreen';
// import LiveSimScreen from './screens/LiveSimScreen';

// const Stack = createNativeStackNavigator();

// function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Landing">
//         <Stack.Screen name="Landing" options={{ headerShown: false }} component={LandingScreen} />
//         <Stack.Screen name="Configure Your Live Stream" component={ConfigurationScreen} />
//         <Stack.Screen name="LiveStream" options={{ headerShown: false }} component={LiveSimScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// export default App;








// import * as React from 'react';
// import { useEffect, useState } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { supabase } from './lib/supabase';
// import { Session } from '@supabase/supabase-js';

// // Screens
// import LoginScreen from './screens/LoginScreen';
// import LandingScreen from './screens/LandingScreen';
// import ConfigurationScreen from './screens/ConfigurationScreen';
// import LiveSimScreen from './screens/LiveSimScreen';

// const Stack = createNativeStackNavigator();

// export default function App() {
//   const [session, setSession] = useState<Session | null>(null);

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session)
//     })
//     supabase.auth.onAuthStateChange((_event, session) => {
//       setSession(session)
//     })
//   }, [])


//   return (
//     <NavigationContainer>
//       {session && session.user ? (
//         // User is logged in — show main app
//         <Stack.Navigator initialRouteName="Configure Your Live Stream">
//           <Stack.Screen name="Configure Your Live Stream" component={ConfigurationScreen} />
//           <Stack.Screen name="LiveStream" component={LiveSimScreen} options={{ headerShown: false }} />
//         </Stack.Navigator>
//       ) : (
//         // User is not logged in — show Auth screen
//         <Stack.Navigator screenOptions={{ headerShown: false }}>
//           <Stack.Screen name="Login Here" component={LoginScreen} />
//         </Stack.Navigator>
//       )}
//     </NavigationContainer>
//   );
// }




import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // Screens
import ConfigurationScreen from './screens/ConfigurationScreen';
import LiveSimScreen from './screens/LiveSimScreen';

import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import LoginScreen from './screens/LoginScreen'
import { Session } from '@supabase/supabase-js'

const useIsSignedIn = () => {
  return true;
};

const useIsSignedOut = () => {
  return !useIsSignedIn();
};

const Stack = createNativeStackNavigator();

export default function App() {
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
  }, [])

  return (
  <NavigationContainer>
    <Stack.Navigator initialRouteName={session == null ? 'SignIn' : 'Home'}>
      {session == null ? (
        <Stack.Screen
          name="SignIn"
          component={LoginScreen}
          options={{ title: 'Sign in' }}
        />
      ) : (
        <>
          <Stack.Screen name="Configure your livestream" component={ConfigurationScreen} />
          <Stack.Screen
            name="LiveStream"
            component={LiveSimScreen}
            options={{ headerShown: false }}
            initialParams={{ session }}
          />
        </>
      )}
    </Stack.Navigator>
  </NavigationContainer>
  )
}