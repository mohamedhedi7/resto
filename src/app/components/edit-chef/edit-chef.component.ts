import { Component } from '@angular/core';
import { ChefService } from '../../services/chef.service';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-chef',
  imports: [FormsModule],
  templateUrl: './edit-chef.component.html',
  styleUrl: './edit-chef.component.css'
})
export class EditChefComponent {
  obj:any ={}
  id!:any;
  constructor(private cServics: ChefService, private activatedRouter: ActivatedRoute) { }
  ngOnInit(): void {
   this.id = this.activatedRouter.snapshot.params['id'];
    this.cServics.getChefById(this.id).subscribe((data)=>{
      this.obj = data.foundChef;
      console.log(this.obj);
      
    })
  }
  editChef(){
    this.cServics.editChef(this.obj).subscribe(
      (data)=>{
        console.log("edit chef : ", data);
        
      }
    )  
  }
}
