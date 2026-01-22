import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-functions.js";

// TODO: replace with your Firebase config
const firebaseConfig = { apiKey:"", authDomain:"", projectId:"", appId:"" };
const app = initializeApp(firebaseConfig);
const functions = getFunctions(app);

window.claim = async () => {
  try {
    const fn = httpsCallable(functions, "claimBingo");
    await fn({ roomId: "room_demo" });
    alert("🎉 ቢንጎ ተረጋግጧል — እባክዎ ይጠብቁ");
  } catch (e) {
    alert("❌ ትክክለኛ ቢንጎ አይደለም");
  }
};
