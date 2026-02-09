import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ChefService } from '../../services/chef.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chef-table',
  imports: [NgFor],
  templateUrl: './chef-table.component.html',
  styleUrl: './chef-table.component.css'
})
export class ChefTableComponent {
  t: any = []
  constructor(private sChef: ChefService, private router: Router) { }
  ngOnInit(): void {
    this.sChef.getAllChefs().subscribe((data) => {
      console.log(data);
      this.t = data.chefs;
    });
  }
  goToInfo(id: any) {
    this.router.navigate(['chefInfo/' + id]);
  }
  goToEdit(id: any) {
    this.router.navigate(['editChef/' + id]);
  }
  deleteChef(id: any) {
    this.sChef.deleteChefById(id).subscribe(
      (data) => {
        console.log("response : ", data);
        if (data.isDeleted) {
          this.sChef.getAllChefs().subscribe(
            (result) => {
              console.log("response : ", result);
              this.t = result.chefs;
            }
          )
        }
      }
    )
  }
}
