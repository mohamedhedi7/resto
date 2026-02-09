import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChefService } from '../../services/chef.service';

@Component({
  selector: 'app-add-chef',
  imports: [FormsModule],
  templateUrl: './add-chef.component.html',
  styleUrl: './add-chef.component.css'
})
export class AddChefComponent {
  obj: any = {}
  constructor(private cService: ChefService){}
  addchef() { 
    this.cService.addChef(this.obj).subscribe(
      (response) => {
        console.log(response);
      }
    )
  }
}
