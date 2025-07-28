import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Button, Input, CheckBox, Card } from "@rneui/themed";
import Avatar from "../components/avatar";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

function ConfigurationScreen({ route, navigation }) {
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const { session } = route.params || {};

  // State for the checkboxes
  const [smallCreator, setSmallCreator] = useState(false);
  const [star, setStar] = useState(false);
  const [superStar, setSuperStar] = useState(false);
  const [accountManager, setAccountManager] = useState(false);
  const [isProfileReady, setIsProfileReady] = useState(false);

  useEffect(() => {
    if (session) {
      getProfile();
    } else {
      console.error("No session found!");
    }
  }, [session]);
  async function getProfile() {
    try {
      console.log("Fetching profile data...");
      setLoading(true);
      if (!session?.user) {
        throw new Error("No user on the session!");
      }
      const { data, error, status } = await supabase
        .from("profiles")
        .select(`username, website, avatar_url`)
        .eq("id", session?.user.id)
        .single();
      if (error && status !== 406) {
        throw error;
      }
      if (data) {
        setUsername(data.username);
        setWebsite(data.website);
        setAvatarUrl(data.avatar_url);
        setIsProfileReady(true);
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile({ username, website, avatar_url }) {
    try {
      setLoading(true);
      console.log("Updating profile...");
      if (!session?.user) {
        console.error("No user on the session!");
      }
      console.log("here now...");
      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        updated_at: new Date(),
      };
      console.log(`Updating profileID: ${session?.user.id}`);
      const { error } = await supabase.from("profiles").upsert(updates);
      console.log(`Successfully updated: ${session?.user.id}`);
      if (error) {
        throw error;
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        <View style={styles.text_wrapper}>
          <Text style={styles.htext}>User Setup</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.verticallySpaced}>
            <Input
              label="Set Username"
              value={username || ""}
              onChangeText={(text) => setUsername(text)}
            />
          </View>

          <View style={styles.verticallySpaced}>
            <Avatar
              size={200}
              url={avatarUrl}
              onUpload={(url) => {
                setAvatarUrl(url);
                updateProfile({ username, website, avatar_url: url });
              }}
            />
          </View>

          <View style={{ marginTop: 15, marginBottom: 10 }}>
            <Button
              title={loading ? "Loading ..." : "Update"}
              onPress={() =>
                updateProfile({ username, website, avatar_url: avatarUrl })
              }
              disabled={loading}
            />
          </View>
        </View>

        <View
          style={{
            marginTop: 30,
            marginBottom: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={styles.htext}>Choose Live Viewer Growth Level</Text>
          <Text style={{ textAlign: "center" }}>
            Your livestream viewers will increase as the simulation goes on and
            hover within the range you select below
          </Text>
        </View>

        <View style={styles.verticallySpaced}>
          <Card>
            <Text
              style={{
                letterSpacing: 0.5,
                marginBottom: 14,
                fontSize: 19,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Small Creator
            </Text>
            <Card.Divider />
            <Text
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              0 to 1,000 viewers
            </Text>
            <CheckBox
              center
              size={32}
              title="Select"
              checked={smallCreator}
              onPress={() => {
                setSmallCreator(!smallCreator);
                setAccountManager(false);
                setStar(false);
                setSuperStar(false);
              }}
            />
          </Card>

          <Card>
            <Text
              style={{
                letterSpacing: 0.5,
                marginBottom: 14,
                fontSize: 19,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Star
            </Text>
            <Card.Divider />
            <Text
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              1,000 to 10,000 viewers
            </Text>
            <CheckBox
              center
              size={32}
              title="Select"
              checked={star}
              onPress={() => {
                setStar(!star);
                setAccountManager(false);
                setSmallCreator(false);
                setSuperStar(false);
              }}
            />
          </Card>

          <Card>
            <Text
              style={{
                letterSpacing: 0.5,
                marginBottom: 14,
                fontSize: 19,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Super Star
            </Text>
            <Card.Divider />
            <Text
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              10,000 to 100,000 viewers
            </Text>
            <CheckBox
              center
              size={32}
              title="Select"
              checked={superStar}
              onPress={() => {
                setSuperStar(!superStar);
                setAccountManager(false);
                setStar(false);
                setSmallCreator(false);
              }}
            />
          </Card>

          <Card>
            <Text
              style={{
                letterSpacing: 0.5,
                marginBottom: 14,
                fontSize: 19,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Celebrity Account Manager
            </Text>
            <Card.Divider />
            <Text
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              100,000 to 1,000,000+ viewers
            </Text>
            <CheckBox
              center
              size={32}
              title="Select"
              checked={accountManager}
              onPress={() => {
                setAccountManager(!accountManager);
                setSmallCreator(false);
                setStar(false);
                setSuperStar(false);
              }}
            />
          </Card>
        </View>

        <View style={[styles.verticallySpaced, styles.mt20]}>
          <Button
            title={isProfileReady ? "Start Livestream" : "Loading..."}
            onPress={() => {
              if (isProfileReady) {
                navigation.navigate("LiveStream", {
                  username: username,
                  profilePic: avatarUrl, // use the actual state once it's guaranteed ready
                });
              } else {
                getProfile();
              }
            }}
            disabled={!isProfileReady} // 🚫 prevents clicking too early
          />
        </View>

        <View style={{ marginTop: 80, marginBottom: 20 }}>
          <Button
            color="#cc0c23"
            title="Sign Out"
            onPress={() => supabase.auth.signOut()}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: "stretch",
  },
  mt20: {
    marginTop: 30,
  },
  htext: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "black",
  },
  text_wrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    textAlign: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
});

export default ConfigurationScreen;
