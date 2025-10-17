export interface JourneyDto {
  journeyID?: number;
  from?: string;
  to?: string;
  date?: Date;
  departure?: string; // C# TimeSpan için string veya özel format (örn. "08:30")
  provider?: string;
  basePrice?: number;
  totalSeat?: number;
  isWifi?: boolean;
  isService?: boolean;
  isTv?: boolean;
  isAir?: boolean
}
