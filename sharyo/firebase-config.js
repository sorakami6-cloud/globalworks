// 社用車管理アプリ Firebase 設定（プロジェクト: nippo-globalworks）
// Firebase JS SDK v12.19.0（CDN / script type="module" で読み込む）
export const firebaseConfig = {
  apiKey: "AIzaSyDEr_ZMsZSXriQgdddkmsRxZikC73V87cU",
  authDomain: "nippo-globalworks.firebaseapp.com",
  projectId: "nippo-globalworks",
  storageBucket: "nippo-globalworks.firebasestorage.app",
  messagingSenderId: "791963724967",
  appId: "1:791963724967:web:acfd28a366b70a6f60bf82"
};
export const FIREBASE_SDK_VERSION = "12.19.0";
// プッシュ通知の公開鍵（Firebase コンソール → プロジェクトの設定 → Cloud Messaging → ウェブプッシュ証明書 の「鍵ペア」）
// 空のあいだは通知の機能を出さない
export const VAPID_KEY = "BIWUAAjKZDIYVv7HZZUoTJb0J1_g81CJqPcoNhHhtKc_VlpNANX8wpQaFUB3Qkr5KXO7VnYTYJI8UN507j4RfWM";
