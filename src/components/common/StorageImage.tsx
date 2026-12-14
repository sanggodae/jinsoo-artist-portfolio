import React, { useEffect, useRef, useState } from 'react';
import { getDownloadURL, getStorage, ref } from 'firebase/storage';
import { getFirebaseApp } from '../../services/firebase';

type StorageImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  onFinalError?: (error: unknown) => void;
};

type FirebaseObjectLocation = { bucket: string; objectPath: string };

/**
 * Resolve the bucket and object path from the common Firebase/GCS URL formats.
 * Important: ref(storage, httpsDownloadUrl) treats the URL as a child path in
 * some Firebase SDK versions. A Storage Reference must be built from the
 * actual bucket + decoded object path before requesting a fresh download URL.
 */
function parseFirebaseObjectLocation(value: string): FirebaseObjectLocation | null {
  if (!value) return null;

  // Native Firebase Storage URI: gs://bucket-name/path/to/object
  if (value.startsWith('gs://')) {
    const match = value.match(/^gs:\/\/([^/]+)\/(.+)$/);
    if (!match) return null;
    try {
      return { bucket: match[1], objectPath: decodeURIComponent(match[2]) };
    } catch {
      return { bucket: match[1], objectPath: match[2] };
    }
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  // Firebase download URL:
  // https://firebasestorage.googleapis.com/v0/b/<bucket>/o/<encoded-object>?...
  if (url.hostname === 'firebasestorage.googleapis.com') {
    const match = url.pathname.match(/^\/v0\/b\/([^/]+)\/o\/(.+)$/);
    if (!match) return null;
    try {
      return { bucket: decodeURIComponent(match[1]), objectPath: decodeURIComponent(match[2]) };
    } catch {
      return { bucket: match[1], objectPath: match[2] };
    }
  }

  // Public GCS URL: https://storage.googleapis.com/<bucket>/<object>
  if (url.hostname === 'storage.googleapis.com') {
    const parts = url.pathname.replace(/^\//, '').split('/');
    if (parts.length < 2 || !parts[0] || !parts.slice(1).join('/')) return null;
    try {
      return { bucket: decodeURIComponent(parts[0]), objectPath: decodeURIComponent(parts.slice(1).join('/')) };
    } catch {
      return { bucket: parts[0], objectPath: parts.slice(1).join('/') };
    }
  }

  return null;
}

/**
 * Loads a saved image URL. If its Firebase download token is stale, resolve the
 * exact bucket/object from the URL and request a fresh URL for that same object.
 * This is read-only: it never uploads, overwrites, or deletes Storage objects.
 */
export const StorageImage: React.FC<StorageImageProps> = ({ src, onError, onFinalError, ...props }) => {
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const attemptedSourceRef = useRef<string | null>(null);

  useEffect(() => {
    setResolvedSrc(src);
    attemptedSourceRef.current = null;
  }, [src]);

  const handleError: React.ReactEventHandler<HTMLImageElement> = async (event) => {
    const originalUrl = src || '';
    const location = parseFirebaseObjectLocation(originalUrl);

    if (location && attemptedSourceRef.current !== originalUrl) {
      attemptedSourceRef.current = originalUrl;
      try {
        const bucketStorage = getStorage(getFirebaseApp(), `gs://${location.bucket}`);
        const objectRef = ref(bucketStorage, location.objectPath);
        const freshUrl = await getDownloadURL(objectRef);
        if (freshUrl && freshUrl !== resolvedSrc) {
          setResolvedSrc(freshUrl);
          return;
        }
        const refreshError = new Error('Firebase Storage returned no new download URL for the existing object.');
        console.error('[StorageImage] URL refresh did not produce a new URL:', {
          source: props.alt || 'unnamed image',
          bucket: location.bucket,
          objectPath: location.objectPath,
        });
        onFinalError?.(refreshError);
      } catch (error) {
        console.error('[StorageImage] Could not refresh Firebase Storage URL:', {
          source: props.alt || 'unnamed image',
          bucket: location.bucket,
          objectPath: location.objectPath,
          error,
        });
        onFinalError?.(error);
      }
    } else if (!location) {
      console.warn('[StorageImage] Unsupported or unrecognized image URL:', {
        source: props.alt || 'unnamed image',
        url: originalUrl,
      });
      onFinalError?.(new Error('Unsupported Firebase Storage URL format.'));
    }

    onError?.(event);
  };

  return <img {...props} src={resolvedSrc} onError={handleError} />;
};
