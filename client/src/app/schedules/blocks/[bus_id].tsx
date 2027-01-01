import Screen from '@/components/layout/Screen';
import ERRORS from '@/constants/errors';
import { routeScheduleBlockType } from '@/schemas/routeScheduleBlock.schema';
import { scheduleStopTimeType } from '@/schemas/scheduleStopTimes.schema';
import { useNotificationsCtx } from '@/store/contexts/notifications.context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useTheme } from '@/providers/ThemeProvider';
import { THEME } from '@/lib/theme';

export default function BusDetails() {
  const { bus_id } = useLocalSearchParams<{ bus_id: string }>();
  const { onSet } = useNotificationsCtx();
  const { resolvedTheme } = useTheme();
  const [bus, setBus] = useState<any | null>();
  const [route, setRoute] = useState<
    (routeScheduleBlockType & { stops: scheduleStopTimeType[] }) | null
  >(null);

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

      const parse = JSON.parse(res);
      const blocksData = parse.schedule.blocks;
      const stopTimesData = parse.schedule.stop_times;
      const blocks = blocksData.filter((item: any) => item.bus_id === bus_id);
      const blocksWithStops = blocks.map((item: any) => ({
        ...item,
        stops: stopTimesData.filter(
          (i: any) => i.schedule_block_id === item.id,
        ),
      }));

      setBus(blocksWithStops);
      setRoute(blocksWithStops[0]);
    };

    getData();
  }, []);

  return (
    <Screen>
      <ScrollView>
        <View className="p-2 ">
          <View className="p-2 border border-border rounded-md bg-card">
            <Text className="text-foreground">Bus: {bus_id}</Text>
            {bus?.map((item: any) => (
              <Text key={item.id} className="text-foreground">
                {item.from_day}-{item.to_day}
              </Text>
            ))}
          </View>
        </View>
        <View className="flex-col gap-2 px-3">
          {route?.stops.map(item => (
            <TouchableOpacity key={item.id}>
              <View className="flex-row px-3 py-3 bg-card/40 border gap-2 border-border items-center rounded-md">
                <View>
                  <FontAwesome5
                    name="map-marker-alt"
                    size={16}
                    color={THEME[resolvedTheme].destructive}
                  />
                </View>
                <View className="flex-1 min-w-0">
                  <Text className="text-foreground" numberOfLines={1}>
                    {item.stop_name}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
