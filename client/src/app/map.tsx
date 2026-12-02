
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { Map, Camera } from "@maplibre/maplibre-react-native";
import { getMapFile } from "../lib/mapFile";

const nameField = [
  "coalesce",
  ["get", "name:ka"],
  ["get", "name"],
  ["get", "name:en"],
];

export default function MapScreen() {
  const [style, setStyle] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getMapFile()
      .then((uri) => {
        setStyle(
          JSON.stringify({
            version: 8,

            glyphs:
              "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",

            sources: {
              osm: {
                type: "vector",
                url: `pmtiles://${uri}`,
              },
            },

            layers: [
              {
                id: "bg",
                type: "background",
                paint: {
                  "background-color": "#f2efe9",
                },
              },
              {
                id: "landcover",
                type: "fill",
                source: "osm",
                "source-layer": "landcover",
                paint: {
                  "fill-color": "#d4e6c3",
                },
              },
              {
                id: "landuse",
                type: "fill",
                source: "osm",
                "source-layer": "landuse",
                paint: {
                  "fill-color": "#e3e0d8",
                },
              },
              {
                id: "water",
                type: "fill",
                source: "osm",
                "source-layer": "water",
                paint: {
                  "fill-color": "#a0c8f0",
                },
              },
              {
                id: "building",
                type: "fill",
                source: "osm",
                "source-layer": "building",
                minzoom: 14,
                paint: {
                  "fill-color": "#d9d0c9",
                },
              },
              {
                id: "roads",
                type: "line",
                source: "osm",
                "source-layer": "transportation",
                paint: {
                  "line-color": "#ffffff",
                  "line-width": 1.5,
                },
              },

              {
                id: "city-labels",
                type: "symbol",
                source: "osm",
                "source-layer": "place",
                minzoom: 2,
                maxzoom: 15,
                layout: {
                  "text-field": ["get", "name"],
                  "text-font": ["Noto Sans Regular"],
                  "text-size": [
                    "interpolate",
                    ["linear"],
                    ["zoom"],
                    3, 10,
                    8, 13,
                    12, 16,
                    14, 18,
                  ],
                  "text-anchor": "center",
                  "text-max-width": 10,
                },
                paint: {
                  "text-color": "#333333",
                  "text-halo-color": "#ffffff",
                  "text-halo-width": 1.5,
                },
              },

              {
                id: "road-labels",
                type: "symbol",
                source: "osm",
                "source-layer": "transportation_name",
                minzoom: 11,
                layout: {
                  "symbol-placement": "line",
                  "text-field": ["get", "name"],
                  "text-font": ["Noto Sans Regular"],
                  "text-size": 11,
                  "text-max-angle": 30,
                  "text-padding": 2,
                },
                paint: {
                  "text-color": "#555555",
                  "text-halo-color": "#ffffff",
                  "text-halo-width": 1.5,
                },
              },
            ],
          })
        );
      })
      .catch((e) => setError(String(e)));
  }, []);

  if (error) {
    return <Text style={{ padding: 40 }}>{error}</Text>;
  }

  if (!style) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <Map style={{ flex: 1 }} mapStyle={style}>
        <Camera center={[44.9, 41.7]} zoom={10} />
      </Map>
    </View>
  );
}
