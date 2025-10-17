import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TicketDto } from '../../../service-models/dto/ticketDto';
import { TicketSearch } from '../../../service-models/request/ticketSearch';
import { TicketListItem } from '../../../service-models/response/ticketListItem';
import { TicketItem } from '../../../service-models/response/ticketItem';
import { map, Observable } from 'rxjs';
import { ServiceResult } from '../../../service-models/service-result';
import { CheckoutDto } from '../../../service-models/dto/checkoutDto';
import { HealthCheckItem } from '../../../service-models/response/healthCheckItem';
@Injectable({ providedIn: 'root' })
export class TicketService extends BaseService<TicketDto, TicketSearch, TicketListItem, TicketItem> {
  constructor(http: HttpClient) { super(http, environment.apiUrls.general, 'tickets') }

  checkout(item: CheckoutDto): Observable<ServiceResult<boolean>> {
    return this.http.post<ServiceResult<ServiceResult<boolean>>>(`${this.baseUrl}/${this.endpoint}/checkout`, item).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
  healthCheck(): Observable<HealthCheckItem> {
    return this.http.get<ServiceResult<HealthCheckItem>>(`${this.baseUrl}/${this.endpoint}/health`).pipe(
      map(response => {
        if (response.isSuccess && response.resultObject) {
          return response.resultObject;
        } else {
          throw new Error(response.message || 'Health check failed');
        }
      })
    );
  }
}