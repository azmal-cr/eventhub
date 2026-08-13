import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { createBooking, getEventById } from '../services/firestore';

const ROWS = 5;
const COLS = 6;

export default function BookingScreen({ route, navigation }: any) {
  const { eventId } = route.params || {};
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    loadEvent();
  }, []);

  async function loadEvent() {
    const e = await getEventById(eventId);
    setEvent(e);
  }

  function toggleSeat(r: number, c: number) {
    const id = `${r}-${c}`;
    setSelectedSeats((s) => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  }

  async function confirmBooking() {
    if (selectedSeats.length === 0) return Alert.alert('Select seats', 'Please select at least one seat');
    try {
      const booking = {
        eventId,
        seats: selectedSeats,
        createdAt: new Date().toISOString(),
        eventTitle: event?.title || ''
      };
      const bookingId = await createBooking(booking);
      navigation.replace('Ticket' as any, { bookingId });
    } catch (e) {
      Alert.alert('Error', 'Failed to create booking.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Seats</Text>
      <Text style={{ marginBottom: 12 }}>{event?.title}</Text>
      <View style={{ marginBottom: 20 }}>
        {Array.from({ length: ROWS }).map((_, r) => (
          <View key={`row-${r}`} style={{ flexDirection: 'row', marginBottom: 8 }}>
            {Array.from({ length: COLS }).map((_, c) => {
              const id = `${r}-${c}`;
              const selected = selectedSeats.includes(id);
              return (
                <TouchableOpacity key={id} style={[styles.seat, selected && styles.seatSelected]} onPress={() => toggleSeat(r, c)} />
              );
            })}
          </View>
        ))}
      </View>
      <Button title={`Confirm (${selectedSeats.length} seats)`} onPress={confirmBooking} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  seat: { width: 36, height: 36, borderRadius: 4, backgroundColor: '#eee', marginRight: 8 },
  seatSelected: { backgroundColor: '#4CAF50' }
});
