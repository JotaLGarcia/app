import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJECT.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_PROJECT.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID",
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export async function solicitarPermissaoPush() {
  try {
    const token = await getToken(messaging, { vapidKey: 'SUA_VAPID_KEY' });
    console.log('Token do dispositivo:', token);
    return token;
  } catch (err) {
    console.error('Erro ao obter token FCM:', err);
  }
}

export function onForegroundMessage(callback) {
  onMessage(messaging, callback);
}
