import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, OAuthProvider } from "firebase/auth";
import { getMessaging, getToken } from "firebase/messaging";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "test-a5ge5s9wtRGk",
  authDomain: "test-e3cef.firebaseapp.com",
  projectId: "test-e3cef",
  storageBucket: "test-e3cef.firebasestorage.app",
  messagingSenderId: "test-757270772652",
  appId: "test-178f29b5364a1493391809",
  measurementId: "test-G-TR6WG1PJL9",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
export const db = getFirestore(app);
const auth = getAuth(app);

export const getFcmToken = async () => {
  try {
    // Request notification permission first
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permission not granted.");
      return null;
    } else {
      const currentToken = await getToken(messaging, {
        vapidKey:
          "BOC6u4t58HEt1AcWFfZf5jVphR9xHHk0QbqD6FcsZyeEIbfmI-sieuPftsbYl9CfmWQPOhMPLCKsG0TNf5WLH4U",
      });
      console.log("currentToken", currentToken);
      return currentToken;
    }
  } catch (err) {
    console.error("An error occurred while retrieving token. ", err);
    return null;
  }
};

export { auth, signInWithPopup, OAuthProvider };
