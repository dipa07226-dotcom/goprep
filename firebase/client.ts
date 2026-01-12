import { initializeApp, getApp , getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyC-inA_7_pXb5aoOL_jBWDB6yd-WVCyhpY",
    authDomain: "goprep-4cde2.firebaseapp.com",
    projectId: "goprep-4cde2",
    storageBucket: "goprep-4cde2.firebasestorage.app",
    messagingSenderId: "356628108262",
    appId: "1:356628108262:web:b0ba6036756fb4f6737c27",
    measurementId: "G-K8EYVVSMM8"
};


const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);