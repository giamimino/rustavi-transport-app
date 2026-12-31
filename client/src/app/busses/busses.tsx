import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import ERRORS from '@/constants/errors';
import api from '@/lib/api';
import { useTheme } from '@/providers/ThemeProvider';
import { useNotificationsCtx } from '@/store/contexts/notifications.context';
import { useState } from 'react';
import { View } from 'react-native';

export default function Busses() {
  const { onSet } = useNotificationsCtx();
  const [buses, setBuses] = useState([]);
  const { setTheme } = useTheme();

  async function fetchBuses() {
    const { ok, data } = await api.get<{ ok: boolean; data: any }>(
      'stops',
      false,
    );

    if (ok) {
      setBuses(data);
    }
  }

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Button onPress={fetchBuses}>
        <Text>Get Buses</Text>
      </Button>

      <View>
        {buses.map((item: any) => (
          <Text key={item.id} className="text-black">
            {item.shortName}
          </Text>
        ))}
      </View>
      <Button
        onPress={() => {
          onSet({
            notif: {
              code: '113132',
              title: ERRORS[113132].title,
              description: ERRORS[113132].description,
            },
            duration: 3000,
            type: 'success',
          });
        }}>
        <Text>PlayNotification</Text>
      </Button>

      <Button
        onPress={() => {
          setTheme('dark');
        }}>
        <Text>Dark</Text>
      </Button>
    </View>
  );
}
