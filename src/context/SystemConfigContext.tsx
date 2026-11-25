"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface FeatureFlagItem {
  id: string;
  key: string;
  name: string;
  description: string | null;
  isEnabled: boolean;
  category: string;
  metadata?: Record<string, any> | null;
}

interface SystemConfigContextType {
  activeModules: Record<string, boolean>;
  flags: FeatureFlagItem[];
  settings: Record<string, string>;
  isFeatureEnabled: (key: string) => boolean;
  getSetting: (key: string, defaultValue?: string) => string;
  refreshConfig: () => Promise<void>;
  loading: boolean;
}

const defaultActiveModules: Record<string, boolean> = {
  payment_gateway: false,
  live_webinar: false,
  bot_notifications: true,
  public_hall_booking: false,
  interactive_dawah_qna: false,
};

const defaultSettings: Record<string, string> = {
  emergency_relief_banner: "true",
  banner_alert_text: "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৪) এর আবেদন শুরু হয়েছে — আসন সীমিত!",
  contact_hotline: "+৮৮০ ৯৬১০-০০১০৮৯",
  maintenance_mode: "false",
};

const SystemConfigContext = createContext<SystemConfigContextType>({
  activeModules: defaultActiveModules,
  flags: [],
  settings: defaultSettings,
  isFeatureEnabled: (key: string) => defaultActiveModules[key] ?? false,
  getSetting: (key: string, def = "") => defaultSettings[key] ?? def,
  refreshConfig: async () => {},
  loading: true,
});

export function SystemConfigProvider({ children }: { children: React.ReactNode }) {
  const [activeModules, setActiveModules] = useState<Record<string, boolean>>(defaultActiveModules);
  const [flags, setFlags] = useState<FeatureFlagItem[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>(defaultSettings);
  const [loading, setLoading] = useState(true);

  const refreshConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/public/features", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        if (data.activeModules) {
          setActiveModules(data.activeModules);
        }
        if (data.flags) {
          setFlags(data.flags);
        }
        if (data.settings) {
          setSettings(data.settings);
        }
      }
    } catch (err) {
      console.warn("Failed to fetch dynamic feature flags & system settings:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshConfig();
    // Poll or re-check every 30 seconds for real-time responsiveness without reload
    const interval = setInterval(refreshConfig, 30000);
    return () => clearInterval(interval);
  }, [refreshConfig]);

  const isFeatureEnabled = useCallback(
    (key: string): boolean => {
      return Boolean(activeModules[key]);
    },
    [activeModules]
  );

  const getSetting = useCallback(
    (key: string, defaultValue = ""): string => {
      return settings[key] ?? defaultValue;
    },
    [settings]
  );

  return (
    <SystemConfigContext.Provider
      value={{
        activeModules,
        flags,
        settings,
        isFeatureEnabled,
        getSetting,
        refreshConfig,
        loading,
      }}
    >
      {children}
    </SystemConfigContext.Provider>
  );
}

export function useSystemConfig() {
  return useContext(SystemConfigContext);
}
