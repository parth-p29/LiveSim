import React from 'react';
import { View, Text, Button } from 'react-native';

function ConfigurationScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Credentials Screen</Text>
      <Button
        title="Go to Final Screen"
        onPress={() => navigation.navigate('LiveStream')}
      />
    </View>
  );
}

export default ConfigurationScreen;