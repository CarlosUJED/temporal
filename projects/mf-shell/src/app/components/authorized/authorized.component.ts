import { AuthService } from './../../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService } from '../../services/token.service';

@Component({
  standalone: true,
  selector: 'app-authorized',
  templateUrl: './authorized.component.html',
  styleUrls: ['./authorized.component.scss']
})
export class AuthorizedComponent implements OnInit {
  code = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private tokenService: TokenService, // Assuming you have a TokenService for handling tokens
    private router:Router
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(data => {
      this.code = data['code'];
      this.getToken();
    });
  }
  getToken() {
   // alert('Code received: ' + this.code);
    this.authService.getToken(this.code).subscribe({
      next: (data) => {
        console.log('Token received:', data);
        this.tokenService.setTokens(data.access_token, data.refresh_token);
        this.router.navigate(['']); // Navigate to home or any other page after successful login
        // You can store the token in localStorage or sessionStorage if needed
     //   localStorage.setItem('access_token', data.access_token);
      },
      error: (error) => {
        console.error('Error fetching token:', error);
      }
    });
  }
}


