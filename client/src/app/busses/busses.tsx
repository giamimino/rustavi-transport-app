import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import api from '@/lib/api';
import { useState } from 'react';
import { View } from 'react-native';

export default function Busses() {
  const [buses, setBuses] = useState([]);

  async function fetchBuses() {
    const { ok, data } = await api.get<{ ok: boolean; data: any }>(
      '/test',
      false,
    );

    if (ok) {
      setBuses(data);
    }
  }

  return (
    <View className="flex-1 items-center justify-center bg-white">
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
    </View>
  );
}
