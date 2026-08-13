# EventHub

EventHub is a cross-platform mobile app (Expo + React Native + TypeScript) scaffold for event discovery and booking (BookMyShow-style).

This scaffold now includes:
- Expo + TypeScript setup
- Firebase integration stubs and Firestore helpers
- Event listing and details loaded from Firestore
- Booking flow with simple seat selection and Firestore-backed bookings
- Ticket generation screen with QR code

Quick start

1. Clone and checkout the scaffold branch:

   git clone https://github.com/azmal-cr/eventhub.git
   cd eventhub
   git checkout scaffold/eventhub

2. Install dependencies:

   yarn install

3. Configure Firebase

   - Create a Firebase project and copy the config.
   - For Expo managed apps, add your Firebase config to app.json under expo.extra (recommended for local dev), for example:

   "expo": {
     ...
     "extra": {
       "FIREBASE_API_KEY": "your_api_key",
       "FIREBASE_AUTH_DOMAIN": "your_project.firebaseapp.com",
       "FIREBASE_PROJECT_ID": "your_project_id",
       "FIREBASE_STORAGE_BUCKET": "your_project.appspot.com",
       "FIREBASE_MESSAGING_SENDER_ID": "your_sender_id",
       "FIREBASE_APP_ID": "your_app_id"
     }
   }

   - Alternatively, use env vars and a plugin to inject them into Constants.manifest.extra.

4. Start Expo:

   yarn start

5. Seed sample events (in-app):

   On the Home screen tap "Seed sample events" to add example events to Firestore.

Notes

- Do NOT commit your secrets into the repo. Use app.json extra with CI secrets or use a proper secrets manager when building.
- Stripe payment flow and advanced seat maps are still to be implemented.

