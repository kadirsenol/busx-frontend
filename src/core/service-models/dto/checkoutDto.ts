import { SeatInfo } from "../response/journeySeatPlanListItem";


export interface CheckoutDto {
  seatInfos: SeatInfo[];
  cardNumber: string;
  tcNo: string[];
  journeyID: number;
}
