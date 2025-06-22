import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../services/resource.service';

@Component({
  standalone: true,
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {

  message = '';

  constructor(
    private resourceService: ResourceService
  ) { }

  ngOnInit(): void {
    this.resourceService.user().subscribe( data => {
      console.warn(data);
      this.message = data.message;
    },
    err => {
      console.log(err);
    });
  }

}
