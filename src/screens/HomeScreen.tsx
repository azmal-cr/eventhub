import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SAMPLE_EVENTS = [
  { id: '1', title: 'Rock Concert - Live', city: 'City A', date: '2026-09-01' },
  { id: '2', title: 'Stand-up Comedy Night', city: 'City B', date: '2026-09-05' },
  { id: '3', title: 'Classical Evening', city: 'City A', date: '2026-09-10' }
];

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={SAMPLE_EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('EventDetails', { eventId: item.id } as any)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.city} • {item.date}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 8, backgroundColor: '#fff', marginBottom: 12, elevation: 2 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 6 }
});
