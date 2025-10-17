import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { LayoutModule } from '../layout/loyout.module';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule, // mutlaka ekle,
    HttpClientModule,
    LayoutModule,   // LayoutComponent + Header + Footer
    AppRoutingModule,  // routing burada
    SharedModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

