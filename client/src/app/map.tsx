import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { Map, Camera } from "@maplibre/maplibre-react-native";
import { getMapFile } from "../lib/mapFile";

export default function MapScreen() {
  const [style, setStyle] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getMapFile()
      .then((uri) => {
        setStyle(
          JSON.stringify({
            version: 8,
            sources: {
              osm: { type: "vector", url: `pmtiles://${uri}` },
            },
            layers: [
              { id: "bg", type: "background", paint: { "background-color": "#f2efe9" } },
              { id: "landcover", type: "fill", source: "osm", "source-layer": "landcover",
                paint: { "fill-color": "#d4e6c3" } },
              { id: "landuse", type: "fill", source: "osm", "source-layer": "landuse",
                paint: { "fill-color": "#e3e0d8" } },
              { id: "water", type: "fill", source: "osm", "source-layer": "water",
                paint: { "fill-color": "#a0c8f0" } },
              { id: "building", type: "fill", source: "osm", "source-layer": "building",
                minzoom: 14, paint: { "fill-color": "#d9d0c9" } },
              { id: "roads", type: "line", source: "osm", "source-layer": "transportation",
                paint: { "line-color": "#ffffff", "line-width": 1.5 } },
            ],
          })
        );
      })
      .catch((e) => setError(String(e)));
  }, []);

  if (error) return <Text style={{ padding: 40 }}>{error}</Text>;
  if (!style) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1 }}>
      <Map style={{ flex: 1 }} mapStyle={style}>
        <Camera center={[44.9, 41.7]} zoom={10} />
      </Map>
    </View>
  );
}