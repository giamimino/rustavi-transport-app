import Screen from '@/components/layout/Screen';
import { Text } from '@/components/ui/text';
import ERRORS from '@/constants/errors';
import { THEME } from '@/lib/theme';
import { useTheme } from '@/providers/ThemeProvider';
import { busType } from '@/schemas/buses.schema';
import { useNotificationsCtx } from '@/store/contexts/notifications.context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BusFront } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import BusCard from '@/components/shared/BusCard';

export default function SchedulesScreen() {
  const [buses, setBuses] = useState<busType[] | null>(null);
  const { onSet } = useNotificationsCtx();
  const { resolvedTheme } = useTheme();
  const opacity = useSharedValue(1);

  useEffect(() => {
    const getData = async () => {
      const res = await AsyncStorage.getItem('transport_data');

      if (!res) {
        onSet({
          notif: {
            code: '113132',
            title: ERRORS[113132].title,
            description: ERRORS[113132].description,
          },
          duration: 2000,
          type: 'error',
        });
        return;
      }

      const data = JSON.parse(res);

      setBuses(data.buses);
    };

    getData();
  }, []);
  return (
    <ScrollView>
      <Screen>
        <View className="flex-col gap-2.5 px-3">
          {buses?.map(item => (
            <BusCard key={item.id} item={item} />
          ))}
        </View>
        <View style={{ height: 125 }} />
      </Screen>
    </ScrollView>
  );
}
