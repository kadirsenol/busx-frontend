import { defaultSearchRequest, SearchRequest } from "../search-request";

export interface TicketSearch extends SearchRequest {
    pnr?: string;
    journeyId?: number;
    seatNo?: number;
    passengerName?: string;
    passengerSurname?: string;
    isMale?: boolean
    tcNo?: number;
}

export const defaultTicketSearch: TicketSearch = {
    ...defaultSearchRequest
};
