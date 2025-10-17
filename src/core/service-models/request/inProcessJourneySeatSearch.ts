import { defaultSearchRequest, SearchRequest } from "../search-request";

export interface InProcessJourneySeatSearch extends SearchRequest {
  inProcessJourneySeatID?: number;
  journeyID?: number;
  seatNo?: number;
}

export const defaultInProcessJourneySeatSearch: InProcessJourneySeatSearch = {
  ...defaultSearchRequest
};
