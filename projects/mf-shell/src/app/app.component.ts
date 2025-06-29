
import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonsLibService } from '@commons-lib';
import { MenuComponent } from './components/menu/menu.component';
import { Router, RouterEvent, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  @ViewChild('menu') menu!: MenuComponent;
  title = 'mf-shell';
  constructor(
    public commonsLibService:CommonsLibService,
    private router: Router
  ) {}

ngOnInit(): void {
  this.router.events
    .pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    )
    .subscribe(() => {
      if (this.menu) {
        this.menu.getLogged();
      }
    });
}
}
