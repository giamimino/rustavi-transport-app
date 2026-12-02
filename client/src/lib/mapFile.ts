import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";

const NAME = "rustavi-tbilisi.pmtiles";

export async function getMapFile(): Promise<string> {
  console.log("start");
  
  
  const dest = FileSystem.documentDirectory + NAME;
  const info = await FileSystem.getInfoAsync(dest);

  if (!info.exists || !info.size) {
    const asset = Asset.fromModule(require("../../assets/maps/rustavi-tbilisi.pmtiles"));
    await asset.downloadAsync();
    await FileSystem.copyAsync({ from: asset.localUri!, to: dest });
  }

  const result = await FileSystem.getInfoAsync(dest);

  if (!result.exists || !result.size) {
    throw new Error("PMTiles file was not copied successfully.");
  }

  return dest;
}