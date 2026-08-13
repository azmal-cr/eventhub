import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { getEvents, createEvent } from '../services/firestore';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    setLoading(true);
    try {
      const res = await getEvents();
      setEvents(res);
    } catch (e) {
      console.warn('Failed to load events (did you initialize Firebase?):', e);
    } finally {
      setLoading(false);
    }
  }

  async function seedSample() {
    try {
      await createEvent({ title: 'Rock Concert - Live', city: 'City A', date: '2026-09-01', description: 'An amazing rock concert.' });
      await createEvent({ title: 'Stand-up Comedy Night', city: 'City B', date: '2026-09-05', description: 'Laugh all night.' });
      await createEvent({ title: 'Classical Evening', city: 'City A', date: '2026-09-10', description: 'A calm classical performance.' });
      Alert.alert('Seeded', 'Sample events added to Firestore.');
      loadEvents();
    } catch (e) {
      Alert.alert('Error', 'Could not seed events. Ensure Firebase is configured.');
    }
  }

  return (
    <View style={styles.container}>
      <Button title="Seed sample events" onPress={seedSample} />
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('EventDetails', { eventId: item.id } as any)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.city} • {item.date}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={{ marginTop: 20 }}>{loading ? 'Loading...' : 'No events yet. Seed sample events.'}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 8, backgroundColor: '#fff', marginBottom: 12, elevation: 2 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 6 }
});
