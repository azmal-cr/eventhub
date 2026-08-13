# EventHub

EventHub is a cross-platform mobile app (Expo + React Native + TypeScript) scaffold for event discovery and booking (BookMyShow-style).

This scaffold includes:
- Expo + TypeScript setup
- Basic navigation and screens (Home, Event Details, Auth, Profile)
- Firebase placeholders (Auth / Firestore / Storage)
- Redux Toolkit + basic store placeholder

Quick start

1. Clone and install

   git clone https://github.com/azmal-cr/eventhub.git
   cd eventhub
   yarn install

2. Configure Firebase

   - Create a Firebase project and copy the config.
   - Create a file named .env (do NOT commit secrets) or set Expo `extra` values.
   - See .env.example for required keys.

3. Run

   yarn start
   (Then open on your device with Expo Go or in a simulator)

Notes

- This is an initial scaffold. Fill Firebase & Stripe credentials before testing auth or payments.
- Branch scaffold/eventhub contains the scaffolded files.

Development

- Add more features: bookings, payments, seat-selection UI, push notifications, admin screens.

