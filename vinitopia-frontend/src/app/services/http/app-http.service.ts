import { inject, Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpTopics } from '../../enums/http-topics';
import { HttpData } from './http-data';
import { environment } from '../../../environments/environment';

@Service()
export class AppHttpService {
  backendUrl: string = environment.backendUrl;

  private httpClient = inject(HttpClient);

  public topic(t: HttpTopics): HttpData {
    let httpData: HttpData = new HttpData(this.httpClient, this.backendUrl);
    httpData.topic(t);
    return httpData;
  }
}
