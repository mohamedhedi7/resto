import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chef',
  imports: [],
  templateUrl: './chef.component.html',
  styleUrl: './chef.component.css'
})
export class ChefComponent {
  @Input() obj: any = {};
  getRandomImage(): string {
    const randomNumber = Math.floor(Math.random() * 3) + 1; 
    return `img/team/chefs_${randomNumber}.png`
  }
}
