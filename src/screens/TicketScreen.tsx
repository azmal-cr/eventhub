import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { getBookingById } from '../services/firestore';

export default function TicketScreen({ route }: any) {
  const { bookingId } = route.params || {};
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const b = await getBookingById(bookingId);
    setBooking(b);
  }

  if (!booking) return (
    <View style={styles.container}><Text>Loading ticket...</Text></View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Ticket</Text>
      <Text style={{ marginBottom: 8 }}>{booking.eventTitle}</Text>
      <Text style={{ marginBottom: 12 }}>Seats: {booking.seats.join(', ')}</Text>
      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <QRCode value={booking.id} size={200} />
      </View>
      <Text style={{ marginTop: 20 }}>Booking ID: {booking.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 }
});
