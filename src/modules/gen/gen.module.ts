import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutComponent } from './checkout/checkout.component';
import { JourneySearchComponent } from './journey/journey-search/journey-search.component';
import { FormsModule } from '@angular/forms';
import { JourneyFormComponent } from './journey/journey-form/journey-form.component';
import { JourneyListComponent } from './journey/journey-list/journey-list.component';
import { JourneySeatComponent } from './journey/journey-seat/journey-seat.component';

const routes: Routes = [
  { path: '', component: JourneySearchComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'journey-form', component: JourneyFormComponent },
  { path: 'journey-list', component: JourneyListComponent },
  { path: 'journey-seat/:journeyId', component: JourneySeatComponent }, // <-- parametre eklendi,

];

@NgModule({
  declarations: [JourneySearchComponent, CheckoutComponent, JourneyFormComponent, JourneyListComponent,JourneySeatComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class GenModule {}

