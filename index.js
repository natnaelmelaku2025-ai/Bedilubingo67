const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.database();

exports.claimBingo = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated");
  }
  const { roomId } = data;
  const uid = context.auth.uid;

  const ref = db.ref(`rooms/${roomId}`);
  const snap = await ref.once("value");
  const room = snap.val();

  if (!room || room.status !== "ACTIVE") {
    throw new functions.https.HttpsError("failed-precondition");
  }
  const card = room.cards && room.cards[uid];
  if (!card || !Array.isArray(room.drawnNumbers)) {
    throw new functions.https.HttpsError("permission-denied");
  }

  const marked = card.map(n => n === "FREE" || room.drawnNumbers.includes(n));
  const wins = [
    [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],
    [15,16,17,18,19],[20,21,22,23,24],
    [0,6,12,18,24],[4,8,12,16,20]
  ];
  const ok = wins.some(w => w.every(i => marked[i]));
  if (!ok) throw new functions.https.HttpsError("permission-denied");

  await ref.update({ status:"WAITING_ADMIN", winner: uid, winTime: Date.now() });
  return { success: true };
});
