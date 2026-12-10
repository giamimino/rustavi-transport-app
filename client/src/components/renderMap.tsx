import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import {
  Map,
  Camera,
  GeoJSONSource,
  Layer,
} from '@maplibre/maplibre-react-native';
import { getMapFile } from '../lib/mapFile';
import { getMapStyle } from '@/constants/MapStyle';
import stops from '@/constants/stops';
import type { FeatureCollection, Point } from 'geojson';
import { copyGlyphs } from '@/lib/copyGlyphs';

type ComponentProps = {
  hasStops?: boolean;
};

export default function RenderMap({ hasStops }: ComponentProps) {
  const [style, setStyle] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [glyphsPath, setGlyphsPath] = useState<string | null>(null);
  const [glyphError, setGlyphError] = useState<string | null>(null);

  const stopsGeoJSON: FeatureCollection<Point> | null = useMemo(
    () =>
      hasStops
        ? {
            type: 'FeatureCollection',
            features: stops.map(stop => ({
              type: 'Feature',
              properties: {
                id: stop.id,
                name: stop.name,
              },
              geometry: {
                type: 'Point',
                coordinates: [stop.lon, stop.lat],
              },
            })),
          }
        : null,
    [stops, hasStops],
  );

  useEffect(() => {
    copyGlyphs()
      .then(path => {
        setGlyphsPath(path);
      })
      .catch(error => {
        setGlyphError(String(error));
      });
  }, [hasStops]);

  useEffect(() => {
    if (!glyphsPath) return;
    getMapFile()
      .then(uri => {
        const mapstyle = getMapStyle(uri, glyphsPath);
        setStyle(mapstyle);
      })
      .catch(e => setError(String(e)));
  }, [glyphsPath]);

  if (glyphError) {
    return <Text>{glyphError}</Text>;
  }

  if (!glyphsPath) {
    return <ActivityIndicator size="large" />;
  }
  if (error) {
    return <Text style={{ padding: 40 }}>{error}</Text>;
  }

  if (!style) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }

  return (
    <Map style={{ flex: 1 }} mapStyle={style}>
      <Camera center={[45.01, 41.54]} zoom={12} />

      {hasStops && stopsGeoJSON && (
        <GeoJSONSource
          id="bus-stops"
          data={stopsGeoJSON}
          cluster
          clusterRadius={50}
          clusterMaxZoom={40}>
          <Layer
            id="clusters"
            type="circle"
            filter={['has', 'point_count']}
            paint={{
              'circle-color': '#0e3d64',
              'circle-radius': 14,
              'circle-stroke-width': 2,
              'circle-stroke-color': '#0d3557',
            }}
          />

          <Layer
            id="cluster-count"
            type="symbol"
            filter={['has', 'point_count']}
            layout={{
              'text-field': ['get', 'point_count'],
              'text-size': 12,
              'text-font': ['Poppins Regular'],
            }}
            paint={{
              'text-color': '#ffffff',
            }}
          />

          <Layer
            id="individual-stops"
            type="circle"
            filter={['!', ['has', 'point_count']]}
            paint={{
              'circle-radius': 6,
              'circle-color': '#0e3d64',
              'circle-stroke-width': 2,
              'circle-stroke-color': '#0d3557',
            }}
          />
        </GeoJSONSource>
      )}
    </Map>
  );
}
