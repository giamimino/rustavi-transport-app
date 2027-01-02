import Screen from '@/components/layout/Screen';
import ERRORS from '@/constants/errors';
import { routeScheduleBlockType } from '@/schemas/routeScheduleBlock.schema';
import { scheduleStopTimeType } from '@/schemas/scheduleStopTimes.schema';
import { useNotificationsCtx } from '@/store/contexts/notifications.context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { Profiler, useEffect, useState } from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@/providers/ThemeProvider';
import { THEME } from '@/lib/theme';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { stopType } from '@/schemas/stops.schema';
import FreeSpace from '@/components/shared/FreeSpace';
import StopCard from '@/components/shared/StopCard';

export default function BusDetails() {
  const { bus_id, shortName, longName } = useLocalSearchParams<{
    bus_id: string;
    shortName: string;
    longName: string;
  }>();
  const { onSet } = useNotificationsCtx();
  const { resolvedTheme } = useTheme();
  const [bus, setBus] = useState<any | null>();
  const [route, setRoute] = useState<
    | (routeScheduleBlockType & {
        stops: (scheduleStopTimeType & { stop_code?: number })[];
      })
    | null
  >(null);

  function switchRoute(input: Record<'from_day' | 'to_day', string>) {
    const expectedBus = bus.filter(
      (item: any) =>
        item.from_day === input.from_day && item.to_day === input.to_day,
    );

    setRoute(expectedBus[0]);
  }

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
      const stopsData = parse.stops as stopType[];

      const blocks = blocksData.filter((item: any) => item.bus_id === bus_id);

      const stopsById = new Map(stopsData.map(stop => [stop.id, stop]));

      const stopTimesByBlock = new Map<number, scheduleStopTimeType[]>();

      for (const stopTime of stopTimesData) {
        const existing = stopTimesByBlock.get(stopTime.schedule_block_id) ?? [];

        existing.push(stopTime);
        stopTimesByBlock.set(stopTime.schedule_block_id, existing);
      }

      const blocksWithStops = blocks.map((item: any) => ({
        ...item,
        stops: (stopTimesByBlock.get(item.id) ?? []).map(stopTime => {
          const stop = stopsById.get(stopTime.stop_id);

          return stop ? { ...stopTime, stop_code: stop.code } : stopTime;
        }),
      }));

      setBus(blocksWithStops);
      setRoute(blocksWithStops[0]);
    };

    getData();
  }, []);

  return (
    <Screen>
      <View className="px-2 pt-2">
        <View className="flex-row gap-2 p-2 border border-border rounded-md bg-card items-center">
          <TouchableOpacity
            onPress={() => {
              router.push('/schedules');
            }}
            className="p-1 border border-border w-20 items-center rounded-md">
            <Text className="text-foreground text-lg font-poppins-semibold">
              {shortName}
            </Text>
          </TouchableOpacity>
          <View>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <View className="py-2 px-3 border border-border items-center rounded-md">
                  <Text className="text-foreground">
                    {route &&
                      route.from_day &&
                      route.to_day &&
                      `${`${route?.from_day.charAt(0)}${route.from_day.slice(1, route.from_day.length).toLowerCase()}`} to ${`${route?.to_day.charAt(0)}${route.to_day.slice(1, route.to_day.length).toLowerCase()}`}`}
                  </Text>
                </View>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="mt-1">
                {bus?.map((item: any) => (
                  <DropdownMenuLabel
                    key={item.id}
                    onPress={() => {
                      switchRoute({
                        from_day: item.from_day,
                        to_day: item.to_day,
                      });
                    }}>
                    <Text>
                      {item.from_day &&
                        item.to_day &&
                        `${`${item.from_day.charAt(0)}${item.from_day.slice(1, item.from_day.length).toLowerCase()}`} to ${`${item?.to_day.charAt(0)}${item.to_day.slice(1, item.to_day.length).toLowerCase()}`}`}
                    </Text>
                  </DropdownMenuLabel>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </View>
        </View>
      </View>
      <FlatList
        data={route?.stops ?? []}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <StopCard
            item={{ ...item, longName, shortName }}
            icon_color={THEME[resolvedTheme].destructive}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: 8,
          gap: 8,
          paddingBottom: 90,
        }}
        style={{
          flex: 1,
        }}
      />
    </Screen>
  );
}
