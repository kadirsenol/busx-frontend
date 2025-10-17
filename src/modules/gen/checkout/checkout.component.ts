import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TicketService } from '../../../core/services/general/ticket/ticket.service';
import { TicketListItem } from '../../../core/service-models/response/ticketListItem';
import { JourneyStateService } from '../../../core/services/state-services/journey-state.service';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { CheckoutDto } from '../../../core/service-models/dto/checkoutDto';



export interface CheckoutData {
  journeyId: number;
  selectedSeats: number[];
  totalPrice: number;
  journey: any;
}

export interface PassengerInfo {
  seatNo: number;
  passengerName: string;
  passengerSurname: string;
  isMale: boolean;
  tcNo: string;
}

export interface CreditCardInfo {
  cardNumber: string;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
}



@Component({
  selector: 'app-checkout.component',
  standalone: false,
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit {
  checkoutData: CheckoutData | null = null;
  passengers: PassengerInfo[] = [];
  creditCard: CreditCardInfo = {
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: ''
  };

  loading = false;
  currentYear = new Date().getFullYear();
  years: number[] = [];
  months: string[] = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

  constructor(
    private router: Router,
    private journeyStateService: JourneyStateService,
    private ticketService: TicketService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.checkoutData = this.journeyStateService.getCheckoutData();

    if (!this.checkoutData || this.checkoutData.selectedSeats.length === 0) {
      this.router.navigate(['/journey-list']);
      return;
    }

    this.initializePassengers();
    this.initializeYears();
  }

  private initializePassengers(): void {
    if (!this.checkoutData) return;

    this.passengers = this.checkoutData.selectedSeats.map(seatNo => ({
      seatNo,
      passengerName: '',
      passengerSurname: '',
      isMale: true,
      tcNo: ''
    }));
  }

  private initializeYears(): void {
    for (let i = 0; i < 10; i++) {
      this.years.push(this.currentYear + i);
    }
  }

  private generatePNR(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let pnr = '';
    for (let i = 0; i < 6; i++) {
      pnr += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pnr;
  }

  formatCardNumber(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\s/g, '');
    let formattedValue = '';

    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += ' ';
      }
      formattedValue += value[i];
    }

    this.creditCard.cardNumber = formattedValue;
  }

  formatCVV(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.creditCard.cvv = input.value.replace(/\D/g, '').slice(0, 3);
  }

  formatTC(passenger: PassengerInfo, event: Event): void {
    const input = event.target as HTMLInputElement;
    passenger.tcNo = input.value.replace(/\D/g, '').slice(0, 11);
  }

  isFormValid(): boolean {
    const passengersValid = this.passengers.every(p =>
      p.passengerName.trim() !== '' &&
      p.passengerSurname.trim() !== '' &&
      p.tcNo.length === 11
    );

    const cardValid =
      this.creditCard.cardNumber.replace(/\s/g, '').length === 16 &&
      this.creditCard.cardHolder.trim() !== '' &&
      this.creditCard.expiryMonth !== '' &&
      this.creditCard.expiryYear !== '' &&
      this.creditCard.cvv.length === 3;

    return passengersValid && cardValid;
  }

  // async completePayment(): Promise<void> {
  //   if (!this.isFormValid() || !this.checkoutData) {
  //     this.toast.info('Lütfen tüm alanları eksiksiz doldurunuz.');
  //     return;
  //   }

  //   this.loading = true;

  //   const pnr = this.generatePNR();

  //   try {
  //     for (const passenger of this.passengers) {
  //       const ticket: TicketListItem = {
  //         pnr: pnr,
  //         journeyId: this.checkoutData.journeyId,
  //         seatNo: passenger.seatNo,
  //         passengerName: passenger.passengerName,
  //         passengerSurname: passenger.passengerSurname,
  //         isMale: passenger.isMale,
  //         tcNo: Number(passenger.tcNo)
  //       };

  //       await this.ticketService.create(ticket).toPromise();
  //     }

  //     await this.delay(1500);

  //     this.toast.success(`Ödeme başarılı! PNR Kodunuz: ${pnr}\n\nBiletleriniz e-posta adresinize gönderilmiştir.`);

  //     this.journeyStateService.clearCheckoutData();
  //     this.router.navigate(['/gen']);
  //   } catch (error) {
  //     console.error('Ödeme hatası:', error);
  //     this.toast.error('Ödeme sırasında bir hata oluştu. Lütfen tekrar deneyiniz.');
  //   } finally {
  //     this.loading = false;
  //   }
  // }






async completePayment(): Promise<void> {
  if (!this.isFormValid() || !this.checkoutData) {
    this.toast.info('Lütfen tüm alanları eksiksiz doldurunuz.');
    return;
  }

  this.loading = true;
  const pnr = this.generatePNR();

  try {
    // 1️⃣ Checkout DTO ile isteği oluştur
    const checkoutRequest: CheckoutDto = {
      seatInfos: this.passengers.map(p => ({
        seatNumber: p.seatNo,
        isMale: p.isMale,
        passengerSurname: p.passengerSurname
      })),
      cardNumber: this.creditCard.cardNumber.replace(/\s/g, ''),
      tcNo: this.passengers.map(p => p.tcNo), // string[] olarak DTO ile uyumlu
      journeyID:this.journeyStateService.getSelectedJourney()?.journeyID!

    };

    console.log(checkoutRequest);

    const checkoutResponse = await this.ticketService.checkout(checkoutRequest).toPromise();

    // 2️⃣ Checkout başarılıysa biletleri oluştur
    for (const passenger of this.passengers) {
      const ticket: TicketListItem = {
        pnr: pnr,
        journeyId: this.checkoutData.journeyId,
        seatNo: passenger.seatNo,
        passengerName: passenger.passengerName,
        passengerSurname: passenger.passengerSurname,
        isMale: passenger.isMale,
        tcNo: Number(passenger.tcNo)
      };

      await this.ticketService.create(ticket).toPromise();
    }

    await this.delay(1500);

    this.toast.success(`Ödeme başarılı! PNR Kodunuz: ${pnr}\n\nBiletleriniz e-posta adresinize gönderilmiştir.`);

    this.journeyStateService.clearCheckoutData();
    this.router.navigate(['/gen']);
  } catch (error) {
    console.error('Ödeme hatası:', error);
    this.toast.error(String(error));
  } finally {
    this.loading = false;
  }
}











  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  backToSeatSelection(): void {
    if (this.checkoutData) {
      this.router.navigate(['/gen/journey-seat', this.checkoutData.journeyId]);
    }
  }
}