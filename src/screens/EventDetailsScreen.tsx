import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { getEventById } from '../services/firestore';

export default function EventDetailsScreen({ route, navigation }: any) {
  const { eventId } = route.params || {};
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    if (eventId) loadEvent();
  }, [eventId]);

  async function loadEvent() {
    const e = await getEventById(eventId);
    setEvent(e);
  }

  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Event Details</Text>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text>{event.city} • {event.date}</Text>
      <Text style={{ marginTop: 12 }}>{event.description}</Text>
      <Button title="Book Now" onPress={() => navigation.navigate('Booking' as any, { eventId: event.id })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 }
});
