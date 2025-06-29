import { TokenService } from './../../services/token.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  standalone: true,
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss']
})
export class LogoutComponent implements OnInit {

  constructor(
    private router: Router,
    private tokenService : TokenService
  ) { }

  ngOnInit(): void {
   // this.tokenService.clear();
    this.tokenService.clear();
    this.router.navigate(['']);
  }

}
