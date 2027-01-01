import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';
import { useTheme } from '@/providers/ThemeProvider';
import { busType } from '@/schemas/buses.schema';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';

export default function BusCard({ item }: { item: busType }) {
  const { resolvedTheme } = useTheme();
  const opacity = useSharedValue(1);

  return (
    <Animated.View style={{ opacity }}>
      <Pressable
        onPressIn={() => {
          opacity.value = withTiming(0.5, { duration: 100 });
        }}
        onPressOut={() => {
          opacity.value = withTiming(1, { duration: 150 });
        }}
        onPress={() => {
          router.push({
            pathname: '/schedules/blocks/[bus_id]',
            params: { bus_id: item.id, shortName: item.shortName },
          });
        }}>
        <View className="flex-row gap-3 w-full bg-card/40 p-3.5 rounded-md items-center border border-border">
          <MaterialCommunityIcons
            name="bus"
            size={24}
            color={THEME[resolvedTheme].accentForeground}
          />

          <View className="w-10 h-8 bg-blue-600 rounded-md items-center justify-center">
            <Text className="text-center font-poppins-medium">
              {item.shortName}
            </Text>
          </View>

          <View className="flex-1 min-w-0">
            <Text className="text-md" numberOfLines={2}>
              {item.longName}
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
