import { defaultSearchRequest, SearchRequest } from "../search-request";

export interface JourneySearch extends SearchRequest {
  from?: string;
  to?: string;
  date?: Date;
  departure?: string;
  provider?: string;
  basePrice?: number;
  totalSeat?: number;
  isWifi?: boolean;
  isService?: boolean;
  isTv?: boolean;
  isAir?: boolean
}

export const defaultJourneySearch: JourneySearch = {
  ...defaultSearchRequest
};
