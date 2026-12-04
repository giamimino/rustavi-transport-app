import RenderMap from '@/components/renderMap';
import { View } from 'react-native';

export default function StopsScreen() {
  return (
    <View className="w-full h-full">
      <View className="absolute top-0 right-0 w-full h-full -z-1">
        <RenderMap hasStops={true} />
      </View>
    </View>
  );
}
