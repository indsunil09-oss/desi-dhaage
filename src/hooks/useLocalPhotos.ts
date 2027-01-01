import { useCallback, useEffect, useRef, useState } from 'react';

export interface LocalPhotoEntry {
  url: string;
  fileName: string;
}

/**
 * Manages optional client-side previews of the owner's official Google Maps
 * photographs directly inside the editorial plates without modifying disk files
 * or introducing any stock / AI imagery.
 *
 * Previews live strictly in browser memory for the current session so the
 * initial deployed website always reflects verified files inside
 * /public/images/google-maps/.
 */
export function useLocalPhotos() {
  const [previews, setPreviews] = useState<Record<string, LocalPhotoEntry>>({});
  const urlsRef = useRef<Set<string>>(new Set());

  const setSlotPhoto = useCallback((slotId: string, file: File) => {
    const objectUrl = URL.createObjectURL(file);
    urlsRef.current.add(objectUrl);

    setPreviews((prev) => {
      const existing = prev[slotId];
      if (existing) {
        URL.revokeObjectURL(existing.url);
        urlsRef.current.delete(existing.url);
      }
      return {
        ...prev,
        [slotId]: {
          url: objectUrl,
          fileName: file.name,
        },
      };
    });
  }, []);

  const clearSlotPhoto = useCallback((slotId: string) => {
    setPreviews((prev) => {
      const existing = prev[slotId];
      if (existing) {
        URL.revokeObjectURL(existing.url);
        urlsRef.current.delete(existing.url);
      }
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  }, []);

  const clearAllPhotos = useCallback(() => {
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current.clear();
    setPreviews({});
  }, []);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  return {
    previews,
    setSlotPhoto,
    clearSlotPhoto,
    clearAllPhotos,
    previewCount: Object.keys(previews).length,
  };
}
