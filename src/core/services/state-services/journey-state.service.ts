import { Injectable } from '@angular/core';
import { JourneyListItem } from '../../service-models/response/JourneyListItem';
import { JourneySearch } from '../../service-models/request/JourneySearch';
import { CheckoutData } from '../../../modules/gen/checkout/checkout.component';

@Injectable({ providedIn: 'root' })
export class JourneyStateService {
  private journeyResults: JourneyListItem[] = [];
  private searchParams: JourneySearch | null = null;
  private selectedJourney: JourneyListItem | null = null;
  private checkoutData: CheckoutData | null = null;
  
  setJourneyResults(journeys: JourneyListItem[]): void {
    this.journeyResults = journeys;
  }

  getJourneyResults(): JourneyListItem[] {
    return this.journeyResults;
  }

  setSearchParams(params: JourneySearch): void {
    this.searchParams = params;
  }

  getSearchParams(): JourneySearch | null {
    return this.searchParams;
  }

  setSelectedJourney(journey: JourneyListItem): void {
    this.selectedJourney = journey;
  }

  getSelectedJourney(): JourneyListItem | null {
    return this.selectedJourney;
  }

  setCheckoutData(data: CheckoutData): void {
    this.checkoutData = data;
  }

  getCheckoutData(): CheckoutData | null {
    return this.checkoutData;
  }

  clearState(): void {
    this.journeyResults = [];
    this.searchParams = null;
    this.selectedJourney = null;
  }
    clearCheckoutData(): void {
    this.checkoutData = null;
  }
}
