import { ApiFailure, ApiSuccess } from '../global';

declare namespace Api {
  namespace v1 {
    namespace buses {
      type Response =
        | ApiFailure
        | ApiSuccess<
            {
              id: string;
              shortName: string;
              longName: string;
              color: string;
              mode: string;
            }[]
          >;
    }

    namespace stops {
      type Response =
        | ApiFailure
        | ApiSuccess<
            {
              id: string;
              code: string;
              name: string;
              lat: number;
              lon: number;
              vehicleMode: string;
            }[]
          >;
    }

    namespace schedules {
      namespace blocks {
        type Response =
          | ApiFailure
          | ApiSuccess<
              {
                id: number;
                bus_id: string;
                from_day: string;
                to_day: string;
                service_dates: string[];
              }[]
            >;
      }

      namespace times {
        type Response =
          | ApiFailure
          | ApiSuccess<
              {
                id: number;
                schedule_block_id: number;
                stop_id: string;
                stop_name: string;
                position: number;
                arrival_times: string;
              }[]
            >;
      }
    }
  }
}
