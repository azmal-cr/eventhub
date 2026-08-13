import { collection, addDoc, getDocs, query, orderBy, doc, getDoc, where } from 'firebase/firestore';
import { getFirebaseFirestore } from './firebase';

export async function createEvent(event: any) {
  const db = getFirebaseFirestore();
  const col = collection(db, 'events');
  const ref = await addDoc(col, event);
  return ref.id;
}

export async function getEvents() {
  const db = getFirebaseFirestore();
  const col = collection(db, 'events');
  const q = query(col, orderBy('date'));
  const snapshot = await getDocs(q);
  const events: any[] = [];
  snapshot.forEach((docSnap) => {
    events.push({ id: docSnap.id, ...docSnap.data() });
  });
  return events;
}

export async function getEventById(eventId: string) {
  const db = getFirebaseFirestore();
  const ref = doc(db, 'events', eventId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createBooking(booking: any) {
  const db = getFirebaseFirestore();
  const col = collection(db, 'bookings');
  const ref = await addDoc(col, booking);
  return ref.id;
}

export async function getBookingById(bookingId: string) {
  const db = getFirebaseFirestore();
  const ref = doc(db, 'bookings', bookingId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}
