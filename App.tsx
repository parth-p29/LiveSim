import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // Screens
import ConfigurationScreen from "./screens/ConfigurationScreen";
import LiveSimScreen from "./screens/LiveSimScreen";

import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import LoginScreen from "./screens/LoginScreen";
import { Session } from "@supabase/supabase-js";

const useIsSignedIn = () => {
  return true;
};

const useIsSignedOut = () => {
  return !useIsSignedIn();
};

const Stack = createNativeStackNavigator();

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={session == null ? "SignIn" : "Home"}>
        {session == null ? (
          <Stack.Screen
            name="SignIn"
            component={LoginScreen}
            options={{ title: "Sign in" }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Configure your livestream"
              component={ConfigurationScreen}
              initialParams={{ session }}
            />

            <Stack.Screen
              name="LiveStream"
              component={LiveSimScreen}
              options={{ headerShown: false }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
