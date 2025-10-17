import { Component, OnInit } from '@angular/core';
import { JourneyListItem } from '../../../../core/service-models/response/JourneyListItem';
import { JourneySearch } from '../../../../core/service-models/request/JourneySearch';
import { Router } from '@angular/router';
import { JourneyStateService } from '../../../../core/services/state-services/journey-state.service';

@Component({
  selector: 'app-journey-list.component',
  standalone: false,
  templateUrl: './journey-list.component.html',
  styleUrl: './journey-list.component.scss'
})
export class JourneyListComponent implements OnInit {
  journeys: JourneyListItem[] = [];
  searchParams: JourneySearch | null = null;
  loading = false;

  constructor(
    private router: Router,
    private journeyStateService: JourneyStateService
  ) {}

  ngOnInit(): void {
    this.journeys = this.journeyStateService.getJourneyResults();
    this.searchParams = this.journeyStateService.getSearchParams();

    if (this.journeys.length === 0) {
      this.router.navigate(['/gen']);
    }
  }

 selectJourney(journey: JourneyListItem): void {
    this.journeyStateService.setSelectedJourney(journey);
    console.log(journey)
    this.router.navigate(['/gen/journey-seat', journey.journeyID]);
  }

  backToSearch(): void {
    this.router.navigate(['/gen']);
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  formatTime(timeString: string): string {
    return timeString.substring(0, 5);
  }
}
