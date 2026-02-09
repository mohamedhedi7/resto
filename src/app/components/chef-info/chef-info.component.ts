import { Component } from '@angular/core';
import { ChefComponent } from '../chef/chef.component';
import { ChefService } from '../../services/chef.service';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-chef-info',
  imports: [ChefComponent],
  templateUrl: './chef-info.component.html',
  styleUrl: './chef-info.component.css'
})
export class ChefInfoComponent {
  foundChef:any={}
  constructor(private cService: ChefService, private activatedRoute:ActivatedRoute){}
  ngOnInit(){
    let teamId = this.activatedRoute.snapshot.params["id"]
    console.log('aaaa');
    this.cService.getChefById(teamId).subscribe(
      (data)=>{
        this.foundChef = data.foundChef
        console.log("found team : ", this.foundChef);
      }
    )
  }

}
