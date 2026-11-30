import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";

const NAME = "rustavi-tbilisi.pmtiles";

export async function getMapFile(): Promise<string> {
  const dest = FileSystem.documentDirectory + NAME;
  const info = await FileSystem.getInfoAsync(dest);

  if (!info.exists) {
    const asset = Asset.fromModule(require("../../assets/maps/rustavi-tbilisi.pmtiles"));
    await asset.downloadAsync();
    await FileSystem.copyAsync({ from: asset.localUri!, to: dest });
  }
  return dest;
}