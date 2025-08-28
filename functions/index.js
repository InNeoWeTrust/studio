const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

exports.notifyNewLiveStream = functions.firestore
  .document("live_streams/{streamId}")
  .onCreate(async (snap, context) => {
    const stream = snap.data();

    const payload = {
      notification: {
        title: `Live Now: ${stream.title}`,
        body: `A ${stream.category} stream is live near you!`,
      },
      data: {
        streamId: context.params.streamId,
        category: stream.category,
      },
    };

    // Send to all users for demo, in production filter by geo-location
    await admin.messaging().sendToTopic("live_alerts", payload);
    console.log("Push notifications sent for new live stream.");
  });
