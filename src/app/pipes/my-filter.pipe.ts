import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myFilter'
})
export class MyFilterPipe implements PipeTransform {

  transform(tab: any, ch: string) {
    if (!tab) return [];
    return tab.filter((elm: any) => elm.categorie == ch)
  }

}
