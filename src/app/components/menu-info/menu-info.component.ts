import { Component } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';
import { MenuService } from '../../services/menu.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu-info',
  imports: [MenuComponent],
  templateUrl: './menu-info.component.html',
  styleUrl: './menu-info.component.css'
})
export class MenuInfoComponent {
  foundMenu:any={}
  constructor(private mService: MenuService, private activatedRoute:ActivatedRoute){}
  ngOnInit(){
    let teamId = this.activatedRoute.snapshot.params["id"]
    console.log('aaaa');
    this.mService.getMenuById(teamId).subscribe(
      (data)=>{
        this.foundMenu = data.foundMenu
        console.log("found team : ", this.foundMenu);
      }
    )
  }
}
