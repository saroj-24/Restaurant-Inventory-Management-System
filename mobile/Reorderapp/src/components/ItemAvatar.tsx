import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors, typography } from '@/theme';
import { IMAGE_BASE_URL } from '../config/api';

interface Props {
  name: string;
  imageKey?: string;
  size?: number;
}

const AVATAR_COLORS = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#96CEB4',
  '#FFEAA7',
  '#DDA0DD',
  '#98D8C8',
  '#F7DC6F',
];

const getColor = (name: string): string =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

const getInitials = (name: string): string =>
  name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

type ImageState = 'png' | 'jpg' | 'failed';

const ItemAvatar: React.FC<Props> = ({ name, imageKey, size = 44 }) => {
  const [imgState, setImgState] = useState<ImageState>('png');

  const getUri = (): string | null => {
    if (!imageKey || imgState === 'failed') return null;
    return `${IMAGE_BASE_URL}/images/inventory/${imageKey}.${imgState}`;
  };

  const handleError = (): void => {
    if (imgState === 'png') {
      setImgState('jpg');
    } else {
      setImgState('failed');
    }
  };

  const uri = getUri();
  const showImage = !!uri;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: showImage ? colors.surfaceSecondary : getColor(name),
        },
      ]}
    >
      {showImage ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
          resizeMode="cover"
          onError={handleError}
        />
      ) : (
        <Text style={[styles.initials, { fontSize: size * 0.35 }]}>
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: {
    ...typography.bodyMedium,
    color: colors.textOnPrimary,
    fontWeight: '700',
  },
});

export default ItemAvatar;
