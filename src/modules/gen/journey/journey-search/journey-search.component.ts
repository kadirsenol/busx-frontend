import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JourneyService } from '../../../../core/services/general/journey/journey.service';
import { StationListItem } from '../../../../core/service-models/response/stationListItem';
import { JourneyDto } from '../../../../core/service-models/dto/journeyDto';
import { defaultJourneySearch, JourneySearch } from '../../../../core/service-models/request/JourneySearch';
import { PageSizeEnum } from '../../../../core/enums/page-size.enum';
import { JourneyStateService } from '../../../../core/services/state-services/journey-state.service';
import { ToastService } from '../../../../core/services/toast-service/toast.service';
import { HealthCheckItem } from '../../../../core/service-models/response/healthCheckItem';
import { TicketService } from '../../../../core/services/general/ticket/ticket.service';

@Component({
  selector: 'app-journey-search',
  standalone: false,
  templateUrl: './journey-search.component.html',
  styleUrls: ['./journey-search.component.scss']
})
export class JourneySearchComponent implements OnInit {
  journeyDto: JourneyDto = {}
  stations: StationListItem[] = [];
  healthData: HealthCheckItem | null = null;
  showModal = false;
  modalTitle = '';

  constructor(
    private router: Router,
    private journeyService: JourneyService,
    private ticketService: TicketService,
    private journeyStateService: JourneyStateService,
    private toast: ToastService
  ) {}

  // Dropdown verileri

  ngOnInit(): void {
  }

 // 🔹 Dropdown'a tıklanınca çağrılacak
  loadStations(): void {
    // Eğer zaten yüklendiyse tekrar çağırma
    if (this.stations.length > 0) return;

    this.journeyService.getAllStations().subscribe({
      next: (response) => {
        this.stations = response.searchResult || [];
      },
      error: (err) => {
        console.error('İstasyonlar yüklenemedi:', err);
      }
    });
  }

  // Popüler rota seçimi
  selectRoute(route: any) {
    this.journeyDto.from = route.from;
    this.journeyDto.to = route.to;
  }

  // Yer değiştir
  swapLocations() {
    const temp = this.journeyDto.from;
    this.journeyDto.from = this.journeyDto.to;
    this.journeyDto.to = temp;
  }


searchTrips() {
  if (!this.journeyDto.from || !this.journeyDto.to || !this.journeyDto.date) {
    this.toast.error("Lütfen nereden, nereye ve tarih bilgilerini doldurunuz.");
    return;
  }

  const searchParams: JourneySearch = { ...defaultJourneySearch };
  searchParams.from = this.journeyDto.from;
  searchParams.to = this.journeyDto.to;
  searchParams.date = this.journeyDto.date;
  searchParams.pageSize = PageSizeEnum.Unlimited;

  this.journeyService.getAll(searchParams).subscribe({
    next: (response) => {
      if (!response.searchResult || response.searchResult.length === 0) {
        // Eğer sonuç boşsa toast error
        this.toast.error("Sefer bulunamadı!");
        return; // navigate yapma
      }

      // Sonuç varsa state'e setle ve yönlendir
      this.journeyStateService.setJourneyResults(response.searchResult);
      this.journeyStateService.setSearchParams(searchParams);
      this.router.navigate(['/gen/journey-list']);
    },
    error: (err) => {
      console.error('Sefer arama hatası:', err);
      this.toast.error("Sefer ararken bir hata oluştu.");
    }
  });
}


  checkJourneysAPI() {
      this.modalTitle = 'JourneysAPI Health Check';
      this.journeyService.healthCheck().subscribe({
        next: (data) => {
          this.healthData = data;
          this.showModal = true;
        },
        error: (error) => {
          this.healthData = {
            status: 'Unhealthy',
            message: error.message,
            databaseConnected: false,
            serverTime: new Date().toISOString(),
            environment: 'Unknown',
            machineName: 'Unknown'
          };
          this.showModal = true;
        }
      });
    }

  // TicketsAPI için örnek (ayrı service varsa onu çağır)
checkTicketsAPI() {
  this.modalTitle = 'TicketsAPI Health Check';
  this.ticketService.healthCheck().subscribe({
    next: (data) => {
      this.healthData = data;
      this.showModal = true;
    },
    error: (error) => {
      this.healthData = {
        status: 'Unhealthy',
        message: error.message,
        databaseConnected: false,
        serverTime: new Date().toISOString(),
        environment: 'Unknown',
        machineName: 'Unknown'
      };
      this.showModal = true;
    }
  });
}

  closeModal() {
    this.showModal = false;
    this.healthData = null;
  }


}
