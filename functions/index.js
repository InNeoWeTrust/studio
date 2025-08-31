
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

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

    // For a real app, you would target specific user segments or topics.
    // Sending to a general "live_alerts" topic for demonstration.
    try {
      await admin.messaging().sendToTopic("live_alerts", payload);
      console.log("Push notification sent for new live stream:", context.params.streamId);
    } catch (error) {
      console.error("Error sending push notification:", error);
    }
  });
