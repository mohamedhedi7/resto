import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-edit-menu',
  imports: [FormsModule],
  templateUrl: './edit-menu.component.html',
  styleUrl: './edit-menu.component.css'
})
export class EditMenuComponent {
  obj: any = {};
  id!: any
  constructor(private activatedRoute: ActivatedRoute, private mService: MenuService) { }
  ngOnInit() {
    this.id = this.activatedRoute.snapshot.params['id'];
    this.mService.getMenuById(this.id).subscribe((res) => {
      console.log("menu : ", res);
      this.obj = res.foundMenu;
    });
  }
  editMenu() {
    this.mService.editMenu(this.obj).subscribe(
      (data) => {
        console.log("edit chef : ", data);

      }
    );
  }
}
