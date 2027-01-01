import api from '@/lib/api';
import { ApiFailure, ApiSuccess } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  DATA: 'transport_data',
  LAST_SYNC: 'transport_last_sync',
};

const SYNC_INTERVAL = 2 * 24 * 60 * 60 * 1000;

export async function syncTransportData() {
  const lastSync = await AsyncStorage.getItem(STORAGE_KEYS.LAST_SYNC);

  if (lastSync && Date.now() - Number(lastSync) < SYNC_INTERVAL) {
    return;
  }

  const downloadResponse = await api.get<ApiFailure | ApiSuccess<any>>(
    `transport/download`,
    false,
  );

  if (!downloadResponse.success) {
    throw new Error('Failed to download transport data');
  }

  await AsyncStorage.multiSet([
    [STORAGE_KEYS.DATA, JSON.stringify(downloadResponse.data)],
    [STORAGE_KEYS.LAST_SYNC, Date.now().toString()],
  ]);
}
