# PrayerSync

PrayerSync is a beginner-friendly SaaS starter app for checking meeting times against Islamic prayer times.

## Folder Structure

```text
PrayerSync/
  client/
    public/
    src/
      AddMeetingPage.jsx
      App.js
      CalendarView.jsx
      DashboardPage.jsx
      index.css
      LandingPage.jsx
      Login.jsx
      main.jsx
      MeetingForm.jsx
      PaymentCancel.jsx
      PaymentSuccess.jsx
      PrayerTimes.jsx
      Pricing.jsx
      ProtectedRoute.jsx
      RamadanMode.jsx
      Register.jsx
    index.html
    package.json
    postcss.config.js
    tailwind.config.js
    vite.config.js
  server/
    config/
      db.js
    controllers/
      authController.js
      meetingController.js
      paymentController.js
      prayerTimesController.js
      ramadanController.js
    middleware/
      authMiddleware.js
    models/
      Meeting.js
      User.js
    routes/
      authRoutes.js
      meetingRoutes.js
      paymentRoutes.js
      prayerTimesRoutes.js
      ramadanRoutes.js
    services/
      notificationScheduler.js
      notificationService.js
    .env
    .env.example
    package.json
    server.js
  package.json
  README.md
```

## Setup

```bash
cd PrayerSync
npm run install-all
cp server/.env.example server/.env
npm run dev
```

The React app runs on `http://localhost:5173`.

The Express API runs on `http://localhost:5000`.

Make sure MongoDB is running locally before starting the server.
# PrayerSync
