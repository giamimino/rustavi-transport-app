import React from 'react';
import { View } from 'react-native';

const FreeSpace = ({ height, className }: { height?: number, className?: string}) => {
  return (
    <View className={className} style={{ height: height ?? 125}} />
  );
}

export default FreeSpace;
