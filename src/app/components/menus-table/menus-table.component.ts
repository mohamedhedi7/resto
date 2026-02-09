import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { MenuService } from '../../services/menu.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menus-table',
  imports: [NgFor],
  templateUrl: './menus-table.component.html',
  styleUrl: './menus-table.component.css'
})
export class MenusTableComponent {
  t: any = []
  constructor(private mService : MenuService, private router: Router) { }
  ngOnInit(): void {
    this.mService.getAllMenu().subscribe(
      (data) => {
        console.log(data);
        this.t = data.menus;
        console.log(this.t[0].chefId.name);
        
      }
    )
  }
  goToInfo(id:any){
    this.router.navigate(['menuInfo/'+ id]);
  }
  goToEdit(id:any){
    this.router.navigate(['editMenu/'+ id]);
  }
  deleteMenu(id: any){
    this.mService.deleteMenuById(id).subscribe(
      (data) => { 
        console.log("response : ", data);
        if (data.isDeleted) {
          this.mService.getAllMenu().subscribe(
            (result) => { 
              console.log("response : ", result);
              this.t = result.menus;
            }
          )
        }
      }   
    )
  }


}
