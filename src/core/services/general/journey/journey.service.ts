import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { map, Observable } from 'rxjs';
import { DetailResponse } from '../../../service-models/detail-response';
import { ServiceResult } from '../../../service-models/service-result';
import { JourneyDto } from '../../../service-models/dto/journeyDto';
import { JourneySearch } from '../../../service-models/request/JourneySearch';
import { JourneyListItem } from '../../../service-models/response/JourneyListItem';
import { JourneyItem } from '../../../service-models/response/JourneyItem';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { StationListItem } from '../../../service-models/response/stationListItem';
import { SearchResponse } from '../../../service-models/search-response';
import { JourneySeatPlanListItem } from '../../../service-models/response/journeySeatPlanListItem';
import { HealthCheckItem } from '../../../service-models/response/healthCheckItem';
import { InProcessJourneySeatDto } from '../../../service-models/dto/inProcessJourneySeatDto';
import { CreateOrEditResponse } from '../../../service-models/create-or-edit-response';
@Injectable({ providedIn: 'root' })
export class JourneyService extends BaseService<JourneyDto, JourneySearch, JourneyListItem, JourneyItem> {
  constructor(http: HttpClient) { super(http, environment.apiUrls.general, 'journey') }
  getAllStations(): Observable<SearchResponse<StationListItem>> {
    return this.http.get<ServiceResult<SearchResponse<StationListItem>>>(`${this.baseUrl}/${this.endpoint}/getAllStations`).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
    getSeatPlan(id:number): Observable<SearchResponse<JourneySeatPlanListItem>> {
    return this.http.get<ServiceResult<SearchResponse<JourneySeatPlanListItem>>>(`${this.baseUrl}/${this.endpoint}/${id}/seats`).pipe(map(response => {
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

    addInProcessJourneySeat(request: InProcessJourneySeatDto | undefined): Observable<CreateOrEditResponse> {
    return this.http.post<ServiceResult<CreateOrEditResponse>>(`${this.baseUrl}/${this.endpoint}/journey-seat/`, request).pipe(map(response => {
      if (response.isSuccess && response.resultObject) return response.resultObject;
      else throw new Error(response.message);
    }));
  }
  deleteInProcessJourneySeat(journeyID: number, seatNo:number): Observable<any> {
    return this.http.delete<ServiceResult<any>>(`${this.baseUrl}/${this.endpoint}/journey-seat/${journeyID}/${seatNo}`).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
}