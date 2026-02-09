import { Component } from '@angular/core';
import { ChefComponent } from '../chef/chef.component';
import { NgFor } from '@angular/common';
import { ChefService } from '../../services/chef.service';

@Component({
  selector: 'app-chefs',
  imports: [ChefComponent, NgFor],
  templateUrl: './chefs.component.html',
  styleUrl: './chefs.component.css'
})
export class ChefsComponent {
  t: any = []
  constructor(private sChef: ChefService) {}
  ngOnInit(): void {
    this.sChef.getAllChefs().subscribe((data:any)=>{
      this.t=data.chefs;
      console.log(this.t);
      
    } );
  }
}