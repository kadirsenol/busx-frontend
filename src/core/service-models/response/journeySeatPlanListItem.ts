export interface SeatInfo {
  seatNumber: number;
  isMale: boolean; // true = erkek, false = kadın
  passengerSurname:string;
}

export interface JourneySeatPlanListItem {
  fullSeats: SeatInfo[];
  emptySeats: number[];
}
