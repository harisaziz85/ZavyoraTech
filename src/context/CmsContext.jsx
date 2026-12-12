import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultCmsData } from '../data/defaultCmsData';

const CmsContext = createContext({
  cms: defaultCmsData,
  loading: false,
  updatedAt: null,
  refreshCms: async () => {},
  updateLocalSection: () => {},
});

const CMS_SECTIONS = ['blogs', 'projects', 'products', 'testimonials', 'services', 'faqs'];

function mergeCmsPayload(remote) {
  if (!remote || typeof remote !== 'object') return defaultCmsData;
  const merged = { ...defaultCmsData };
  for (const key of CMS_SECTIONS) {
    if (Array.isArray(remote[key])) {
      merged[key] = remote[key];
    }
  }
  return merged;
}

export function CmsProvider({ children }) {
  const [cms, setCms] = useState(defaultCmsData);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState(null);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch(`/api/cms.php?t=${Date.now()}`, {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.ok && json.data) {
        setCms(mergeCmsPayload(json.data));
        setUpdatedAt(json.updatedAt || json.data._updatedAt || null);
      }
    } catch {
      // Fallback seamlessly to bundled defaultCmsData (e.g. local Vite dev without PHP)
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  const updateLocalSection = useCallback((section, items) => {
    setCms((prev) => ({
      ...prev,
      [section]: items,
    }));
  }, []);

  return (
    <CmsContext.Provider value={{ cms, loading, updatedAt, refreshCms, updateLocalSection }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return useContext(CmsContext);
}
