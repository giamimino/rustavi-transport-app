export const AzRyTransportAPIs = {
  buses:
    "https://rustavi-transit.azrycloud.com/pis-gateway/api/v3/routes?modes=BUS,SUBWAY,GONDOLA&locale=ka",
  generateScheduleApi: (id: string) =>
    `https://rustavi-transit.azrycloud.com/pis-gateway/api/v3/routes/${id}/schedule?patternSuffix=1:01&locale=ka`,
  stops:
    "https://rustavi-transit.azrycloud.com/pis-gateway/api/v2/stops?locale=ka",
} as const;

// https://rustavi-transit.azrycloud.com/pis-gateway/api/v3/routes/{busId/BusCode/Example:1:R826}/schedule?patternSuffix=1:01&locale=ka
