import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuService } from '../../services/menu.service';
import { ChefService } from '../../services/chef.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-add-menu',
  imports: [FormsModule, NgFor],
  templateUrl: './add-menu.component.html',
  styleUrl: './add-menu.component.css'
})
export class AddMenuComponent {
  obj: any = {}
  chefs: any = []
  constructor(private mService: MenuService, private cService: ChefService) { }
  ngOnInit() {
    this.cService.getAllChefs().subscribe((data) => {
      this.chefs = data.chefs
      console.log(this.chefs);
    })
  }
  addMenu() {
    this.mService.addMenu(this.obj).subscribe(
      (data) => {
        console.log(data);
      }
    )
  }
}
