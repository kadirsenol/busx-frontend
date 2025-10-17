import { Component, OnInit } from '@angular/core';
import { JourneyService } from '../../../../core/services/general/journey/journey.service';
import { JourneyDto } from '../../../../core/service-models/dto/journeyDto';
import { StationListItem } from '../../../../core/service-models/response/stationListItem';
import { ToastService } from '../../../../core/services/toast-service/toast.service';

@Component({
  selector: 'app-journey-form',
  standalone: false,
  templateUrl: './journey-form.component.html',
  styleUrls: ['./journey-form.component.scss']
})
export class JourneyFormComponent implements OnInit {
  journey: JourneyDto = {};
  stations: StationListItem[] = [];

  constructor(private journeyService: JourneyService, private toast: ToastService) {}

  ngOnInit(): void {
    this.loadStations();
  }

  loadStations(): void {
    this.journeyService.getAllStations().subscribe({
      next: res => (this.stations = res.searchResult),
      error: err => console.error('İstasyonlar yüklenemedi:', err)
    });
  }

  createJourney(): void {
    if (!this.journey.from || !this.journey.to || !this.journey.date || !this.journey.departure) {
      this.toast.error("Lütfen zorunlu alanları doldurunuz.");
      return;
    }

    this.journeyService.create(this.journey).subscribe({
      next: res => {
        this.toast.success('Sefer başarıyla eklendi!');
        this.journey = {}; // formu sıfırla
      },
      error: err => {
        console.error(err);
        this.toast.error('Sefer eklenirken hata oluştu.');
      }
    });
  }
}
