import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, Input, Slider } from '@rneui/themed'
import Avatar from '../components/avatar';
import { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

function ConfigurationScreen({ route, navigation }) {

  const [loading, setLoading] = useState(false)
  const [username, setUsername] = useState('')
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const { session } = route.params || {};

  useEffect(() => {
    if (session) {
      getProfile()
    }
    else{
      console.error('No session found!')
    }
  }, [session])
  async function getProfile() {
    try {
      console.log('Fetching profile data...')
      setLoading(true)
      if (!session?.user) {
        throw new Error('No user on the session!')
      }
      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session?.user.id)
        .single()
      if (error && status !== 406) {
        throw error
      }
      if (data) {
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
  }) {
    try {
      setLoading(true)
      console.log('Updating profile...')
      if (!session?.user) {
        console.error('No user on the session!')
      }
      console.log('here now...')
      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        updated_at: new Date(),
      }
      console.log(`Updating profileID: ${session?.user.id}`)
      const { error } = await supabase.from('profiles').upsert(updates)
      console.log(`Successfully updated: ${session?.user.id}`)
      if (error) {
        throw error
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.verticallySpaced}>
        <Input label="Set Username" value={username || ''} onChangeText={(text) => setUsername(text)} />
      </View>

      <View style={styles.verticallySpaced}>
        <Input label="Follower Level" value={username || ''} onChangeText={(text) => setUsername(text)} />
        <Slider
          value={0.5}
          onValueChange={(value) => console.log(`Follower level: ${value}`)}
          minimumValue={1}
          maximumValue={2000000}
          step={200}
          />
      </View>
      <View style={styles.verticallySpaced}>
        <Avatar
          size={200}
          url={avatarUrl}
          onUpload={(url) => {
            setAvatarUrl(url)
            updateProfile({ username, website, avatar_url: url })
          }}
        />
      </View>
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <Button
          title={loading ? 'Loading ...' : 'Update'}
          onPress={() => updateProfile({ username, website, avatar_url: avatarUrl })}
          disabled={loading}
        />

        <Button
          title="Go to Final Screen"
          onPress={() => navigation.navigate('LiveStream')}
        />

      </View>

      <View style={styles.verticallySpaced}>
        <Button title="Sign Out" onPress={() => supabase.auth.signOut()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: 12,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: 'stretch',
  },
  mt20: {
    marginTop: 20,
  },
})

export default ConfigurationScreen;