import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function AuthScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auth</Text>
      <Text>This is a placeholder authentication screen.</Text>
      <Button title="Sign in (placeholder)" onPress={() => navigation.replace('Root')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 }
});
