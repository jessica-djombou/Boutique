import { Colors } from '@/constants/Colors';
import React from 'react';
import { Dimensions, View } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');

export type BlobVariant = 'create' | 'login' | 'password';

const CONFIGS: Record<BlobVariant, {
  height: number;
  blobs: Array<{ top: number; left?: number; right?: number; size: number; color: string; opacity?: number }>;
}> = {
  create: {
    height: H * 0.43,
    blobs: [
      { top: -W * 0.1, left: -W * 0.2, size: W * 0.52, color: Colors.blobLight, opacity: 0.45 },
      { top: -W * 0.28, left: W * 0.08, size: W * 1.05, color: Colors.primary },
    ],
  },
  login: {
    height: H * 0.46,
    blobs: [
      { top: -W * 0.12, right: W * 0.1, size: W * 0.5, color: Colors.blobLight, opacity: 0.45 },
      { top: -W * 0.2, right: -W * 0.2, size: W * 1.0, color: Colors.primary },
    ],
  },
  password: {
    height: H * 0.38,
    blobs: [
      { top: -W * 0.3, left: W * 0.12, size: W * 0.85, color: Colors.blobLight, opacity: 0.45 },
      { top: -W * 0.28, left: -W * 0.08, size: W * 0.88, color: Colors.primary },
    ],
  },
};

export function BlobHeader({ variant }: { variant: BlobVariant }) {
  const { height, blobs } = CONFIGS[variant];
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, height, overflow: 'hidden' }}
    >
      {blobs.map((b, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            top: b.top,
            ...(b.left !== undefined ? { left: b.left } : {}),
            ...(b.right !== undefined ? { right: b.right } : {}),
            width: b.size,
            height: b.size,
            borderRadius: b.size / 2,
            backgroundColor: b.color,
            opacity: b.opacity ?? 1,
          }}
        />
      ))}
    </View>
  );
}