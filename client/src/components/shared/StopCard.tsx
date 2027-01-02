import { Text } from '@/components/ui/text';
import { scheduleStopTimeType } from '@/schemas/scheduleStopTimes.schema';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { memo } from 'react';
import { TouchableOpacity, View } from 'react-native';

function StopCard({
  item,
  icon_color,
}: {
  item: scheduleStopTimeType & {
    stop_code?: number;
    shortName: string
    longName: string
  };
  icon_color: string;
}) {

  return (
    <TouchableOpacity
      onPress={() => {
        router.push({
      pathname: '/schedules/blocks/stop_times',
      params: item,
    });
      }}>
      <View className="flex-row px-3 py-3 bg-card/40 border gap-2 border-border items-center rounded-md">
        <View>
          <FontAwesome5 name="map-marker-alt" size={16} color={icon_color} />
        </View>
        <View className="flex-1 min-w-0">
          <Text className="text-foreground" numberOfLines={1}>
            {item.stop_name}
          </Text>
        </View>

        {item.stop_code && (
          <View className="w-10 h-8 border border-border items-center justify-center rounded-md">
            <Text
              className="text-accent-foreground font-poppins-medium text-center"
              style={{
                includeFontPadding: false,
                textAlignVertical: 'center',
              }}>
              {item.stop_code}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

 export default memo(StopCard)