import * as TaskManager from 'expo-task-manager';
import * as BackgroundTask from 'expo-background-task';
import * as Network from 'expo-network';
import { syncTransportData } from '@/services/sync-transport.service';

export const TRANSPORT_SYNC_TASK = 'rta-transport-sync';

TaskManager.defineTask(TRANSPORT_SYNC_TASK, async () => {
  try {
    const network = await Network.getNetworkStateAsync();

    if (
      !network.isConnected ||
      network.type === Network.NetworkStateType.WIFI
    ) {
      return BackgroundTask.BackgroundTaskResult.Success;
    }

    await syncTransportData();

    return BackgroundTask.BackgroundTaskResult.Success;
  } catch (error) {
    console.error('[Background Sync]', error);

    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function registerTransportSyncTask() {
  const isRegistered =
    await TaskManager.isTaskRegisteredAsync(TRANSPORT_SYNC_TASK);

  if (isRegistered) return;

  await BackgroundTask.registerTaskAsync(TRANSPORT_SYNC_TASK, {
    minimumInterval: 2 * 24 * 60,
  });
}
