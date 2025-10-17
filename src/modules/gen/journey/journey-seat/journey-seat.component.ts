import { Component, OnInit } from '@angular/core';
import { JourneyListItem } from '../../../../core/service-models/response/JourneyListItem';
import { ActivatedRoute, Router } from '@angular/router';
import { JourneyStateService } from '../../../../core/services/state-services/journey-state.service';
import { TicketService } from '../../../../core/services/general/ticket/ticket.service';
import { defaultTicketSearch, TicketSearch } from '../../../../core/service-models/request/ticketSearch';
import { PageSizeEnum } from '../../../../core/enums/page-size.enum';
import { TicketListItem } from '../../../../core/service-models/response/ticketListItem';
import { CheckoutData } from '../../checkout/checkout.component';
import { JourneyService } from '../../../../core/services/general/journey/journey.service';
import { InProcessJourneySeatDto } from '../../../../core/service-models/dto/inProcessJourneySeatDto';
import { Toast } from 'primeng/toast';
import { ToastService } from '../../../../core/services/toast-service/toast.service';

interface Seat {
  number: number;
  status: 'available' | 'male' | 'female';
  selected: boolean;
}

@Component({
  selector: 'app-journey-seat.component',
  standalone: false,
  templateUrl: './journey-seat.component.html',
  styleUrl: './journey-seat.component.scss'
})
export class JourneySeatComponent implements OnInit {
  journey: JourneyListItem | null = null;
  seats: Seat[][] = [];
  loading = true;
  selectedSeats: number[] = [];
  totalPrice: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private journeyStateService: JourneyStateService,
    private toastService: ToastService,
    private journeyService: JourneyService

  ) { }

  ngOnInit(): void {
    const journeyId = Number(this.route.snapshot.paramMap.get('journeyId'));
    this.journey = this.journeyStateService.getSelectedJourney();

    if (!this.journey || this.journey.journeyID !== journeyId) {
      this.router.navigate(['/journey-list']);
      return;
    }

    this.initializeSeats();
    this.loadTickets(journeyId);
  }

  private initializeSeats(): void {
    if (!this.journey?.totalSeat) return;

    const totalSeats = this.journey.totalSeat;
    const seatsPerRow = 4;
    const rows = Math.ceil(totalSeats / seatsPerRow);

    this.seats = [];
    let seatNumber = 1;

    for (let row = 0; row < rows; row++) {
      const rowSeats: Seat[] = [];

      for (let col = 0; col < seatsPerRow; col++) {
        if (seatNumber <= totalSeats) {
          rowSeats.push({
            number: seatNumber,
            status: 'available',
            selected: false
          });
          seatNumber++;
        }
      }

      this.seats.push(rowSeats);
    }
  }

  private loadTickets(journeyId: number): void {
    this.journeyService.getSeatPlan(journeyId).subscribe({
      next: (response) => {
        const seatPlan = response.searchResult[0];
        if (seatPlan) {
          seatPlan.fullSeats.forEach(seatInfo => {
            const seat = this.findSeatByNumber(seatInfo.seatNumber);
            if (seat) seat.status = seatInfo.isMale ? 'male' : 'female';
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Koltuk planı yüklenirken hata oluştu', error);
        this.loading = false;
      }
    });
  }

  private findSeatByNumber(seatNumber: number): Seat | undefined {
    for (const row of this.seats) {
      const seat = row.find(s => s.number === seatNumber);
      if (seat) return seat;
    }
    return undefined;
  }


  async selectSeat(seat: Seat): Promise<void> {
    if (seat.status !== 'available') return;

    if (!seat.selected) {
      const dto: InProcessJourneySeatDto = {
        journeyID: this.journey?.journeyID,
        seatNo: seat.number
      };

      try {
        await this.journeyService.addInProcessJourneySeat(dto).toPromise();
      } catch (err: any) {
        console.log(err);
        this.toastService.error("Bu koltuk başkası tarafından işlem altında.");
        return;
      }
    }
    else if (seat.selected) {
      try {
        await this.journeyService.deleteInProcessJourneySeat(this.journey?.journeyID!, seat.number).toPromise();
      } catch (err: any) {
        console.log(err);
        this.toastService.error("Koltuk iptali sırasında bir hata oluştu");
        return;
      }
    }



    seat.selected = !seat.selected;
    if (seat.selected) this.selectedSeats.push(seat.number);
    else {
      const index = this.selectedSeats.indexOf(seat.number);
      if (index > -1) this.selectedSeats.splice(index, 1);
    }
    this.updateTotalPrice();
  }


  private updateTotalPrice(): void {
    const seatCount = this.selectedSeats.length;
    const seatPrice = this.journey?.basePrice || 0;
    this.totalPrice = seatCount * seatPrice;
  }

  getSeatClass(seat: Seat): string {
    if (seat.selected) return 'seat selected';
    if (seat.status === 'male') return 'seat male';
    if (seat.status === 'female') return 'seat female';
    return 'seat available';
  }

  backToList(): void {
    this.router.navigate(['/gen/journey-list']);
  }

  confirmSelection(): void {
    if (this.selectedSeats.length === 0) {
      alert('Lütfen en az bir koltuk seçiniz.');
      return;
    }

    if (!this.journey) {
      return;
    }

    const checkoutData: CheckoutData = {
      journeyId: this.journey.journeyID,
      selectedSeats: [...this.selectedSeats],
      totalPrice: this.totalPrice,
      journey: this.journey
    };

    this.journeyStateService.setCheckoutData(checkoutData);

    this.router.navigate(['/gen/checkout']);
  }
}
