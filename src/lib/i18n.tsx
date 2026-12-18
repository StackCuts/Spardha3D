"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AppLanguage = "mr" | "semi" | "en";

export interface LocalizedText {
  mr: string;
  semi: string;
  en: string;
}

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "ganit3d_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("semi");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AppLanguage | null;
      if (saved === "mr" || saved === "semi" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
  };

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export const UI_COPY = {
  brandName: {
    mr: "स्पर्धा 3D",
    semi: "Spardha3D",
    en: "Spardha3D",
  },
  heroBadge: {
    mr: "महाराष्ट्र पोलीस भरती • तलाठी • MPSC Combine",
    semi: "Maharashtra Police Bharti • Talathi • MPSC",
    en: "Maharashtra Police Bharti • Saralseva • MPSC",
  },
  heroTitle: {
    mr: "अंकगणित व बुद्धिमत्तेची भीती संपवा — शून्य पाया ते 3D शॉर्टकट!",
    semi: "Ankganit & Buddhimatta आता 3D मध्ये पहा आणि पक्के समजा!",
    en: "Master Ankganit & Reasoning in Interactive 3D",
  },
  heroSubtitle: {
    mr: "प्रत्येक प्रश्नाचे २ हल: पद्धत १ (शून्य बेसिक) + पद्धत २ (१५-सेकंद ट्रिक) आणि ३D सिम्युलेशनसह.",
    semi: "Algebra आणि Geometry चे कठीण concepts आता 3D मॉडेल्स आणि 60-सेकंद Audio सह सहज शिका.",
    en: "Master Maharashtra SSC Algebra & Geometry with interactive 3D models and 60-sec audio guides.",
  },
  startFreeTrial: {
    mr: "मोफत सुरू करा",
    semi: "Free मध्ये सुरू करा",
    en: "Start Free Now",
  },
  openAppDemo: {
    mr: "संपूर्ण 3D डेमो पहा",
    semi: "Full 3D Demo पहा",
    en: "Try Full 3D Demo",
  },
  installApp: {
    mr: "फोनवर ॲप इन्स्टॉल करा",
    semi: "Install App (होम स्क्रीनवर जोडा)",
    en: "Install App on Home Screen",
  },
  installedLabel: {
    mr: "ॲप इन्स्टॉल आहे",
    semi: "App Installed",
    en: "App Installed",
  },
  navLearn: {
    mr: "अभ्यास",
    semi: "अभ्यास (Learn)",
    en: "Learn",
  },
  navPractice: {
    mr: "सराव",
    semi: "प्रॅक्टिस (Quiz)",
    en: "Practice",
  },
  navProfile: {
    mr: "प्रोफाइल",
    semi: "प्रोफाइल (Profile)",
    en: "Profile",
  },
  trialBadge: {
    mr: "फ्री स्टार्टर पॅक",
    semi: "Free Starter Pack",
    en: "Free Starter Pack",
  },
  onlineLabel: {
    mr: "ऑनलाइन",
    semi: "Online",
    en: "Online",
  },
  offlineLabel: {
    mr: "इंटरनेट नाही",
    semi: "No Internet",
    en: "No Internet",
  },
} as const;
