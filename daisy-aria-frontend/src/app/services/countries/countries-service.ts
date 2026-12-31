import { Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import * as lod from 'remeda';

@Service()
export class CountriesService {
  public getCountryName(code: string): string {
    let found = lod.find(environment.countries, (n) => n.value === code);
    if (found) {
      return found.label;
    } else {
      return '';
    }
  }

  public getCountryObject(code: string): any {
    let found = lod.find(environment.countries, (n) => n.value === code);
    if (found) {
      return found;
    } else {
      return null;
    }
  }
}
