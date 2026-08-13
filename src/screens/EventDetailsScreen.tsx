import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function EventDetailsScreen({ route, navigation }: any) {
  const { eventId } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Event Details</Text>
      <Text>Showing details for event id: {eventId}</Text>
      <Button title="Book Now" onPress={() => alert('Booking flow not implemented yet (scaffold)')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 }
});
