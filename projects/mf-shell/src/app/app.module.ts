import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './components/home/home.component';
import { AuthorizedComponent } from './components/authorized/authorized.component';
import { ResourceInterceptor } from './interceptors/resource.interceptor';
import { MenuComponent } from './components/menu/menu.component';


@NgModule({
  declarations: [
    AppComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MenuComponent,
    AuthorizedComponent
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass: ResourceInterceptor,multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
