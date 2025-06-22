import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../services/resource.service';

@Component({
  standalone: true,
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  message = '';

  constructor(
    private resourceService: ResourceService
  ) { }

  ngOnInit(): void {
    this.resourceService.admin().subscribe( data => {
      this.message = data.message;
    },
    err => {
      console.log(err);
    });
  }

}
