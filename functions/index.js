
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const axios = require("axios");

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

    try {
      await admin.messaging().sendToTopic("live_alerts", payload);
      console.log("Push notification sent for new live stream:", context.params.streamId);
    } catch (error) {
      console.error("Error sending push notification:", error);
    }
  });

exports.updateEcoQuizLeaderboard = functions.firestore
  .document("leaderboards/eco_quiz/scores/{uid}")
  .onWrite(async (_change, _ctx) => {
    const col = admin.firestore().collection("leaderboards/eco_quiz/scores");
    const snap = await col.orderBy("score","desc").limit(50).get();
    const top = snap.docs.map(d => ({ uid: d.id, ...d.data() }));
    await admin.firestore().doc("leaderboards/eco_quiz_top/summary").set({
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      top
    });
  });

exports.fetchEnvNews = functions.pubsub.schedule("every 1 hours").onRun(async () => {
  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: "climate change OR renewable energy OR environment",
        apiKey: functions.config().news.key || "YOUR_NEWS_API_KEY"
      }
    });

    const articles = response.data.articles;
    const newsCollection = db.collection("environmentNews");
    const batch = db.batch();

    for (const article of articles) {
      const docId = encodeURIComponent(article.url);
      const docRef = newsCollection.doc(docId);
      batch.set(docRef, {
        title: article.title,
        description: article.description,
        url: article.url,
        source: article.source.name,
        imageUrl: article.urlToImage,
        timestamp: new Date(article.publishedAt)
      }, { merge: true });
    }
    await batch.commit();
    console.log("Environment news updated successfully!");
  } catch (error) {
    console.error("Error fetching environmental news:", error);
  }
});


/**
 * Creates a public-facing 'alert' document whenever a user creates a 'report'.
 * This decouples raw user reports from what is shown publicly on the map.
 */
exports.createAlertFromReport = functions.firestore
  .document("reports/{reportId}")
  .onCreate(async (snap, context) => {
    const report = snap.data();
    
    // Construct the public alert data from the report.
    const alertData = {
      type: 'community', // All user-submitted reports are community alerts.
      category: report.type,
      title: `${report.type} reported`,
      description: report.description,
      location: report.location,
      timestamp: report.timestamp || admin.firestore.FieldValue.serverTimestamp(),
      source: "Community Report",
      originalReportId: context.params.reportId,
    };

    try {
      await db.collection("alerts").add(alertData);
      console.log(`Alert created from report: ${context.params.reportId}`);
    } catch (error) {
      console.error(`Error creating alert for report ${context.params.reportId}:`, error);
    }
  });
