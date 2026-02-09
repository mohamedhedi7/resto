import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  @Input() obj: any;
  getRandomImage(): string {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    return `img/food_menu/single_food_${randomNumber}.png`
  }
}
