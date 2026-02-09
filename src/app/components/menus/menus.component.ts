import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';
import { MenuService } from '../../services/menu.service';
import { MyFilterPipe } from '../../pipes/my-filter.pipe';

@Component({
  selector: 'app-menus',
  imports: [MenuComponent, NgFor, MyFilterPipe],
  templateUrl: './menus.component.html',
  styleUrl: './menus.component.css'
})
export class MenusComponent {
  menus: any = []
  constructor(private menuService: MenuService) { }
  ngOnInit() {
    this.menuService.getAllMenu().subscribe((data: any) => {
      this.menus = data.menus;
      console.log(this.menus);
    });
  }
}
