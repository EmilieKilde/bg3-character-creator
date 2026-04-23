import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {shareReplay} from 'rxjs/operators';

const BASE = 'https://www.dnd5eapi.co/api';

@Injectable({
  providedIn: 'root',
})
export class Bg3ApiService {
  //in-memory cache keyed by API path - preventing duplicate HTTP calls when navigating back and forth(no re-fetching data)
  private cache = new Map<string, Observable<any>>();

  constructor(private http: HttpClient){}

  private get<T>(path: string): Observable<T>{
    if(!this.cache.has(path)){
      //shareReplay executes the HTTP request one time, replays latest value to all future subscribers. goog for read-only APIs(they rarely change :3)
      this.cache.set(path, this.http.get<T>(BASE + path).pipe(shareReplay(1))
    );
    }
    //using non-null operator as i just ensured it exists above
    return this.cache.get(path)!;
  }
  //methods to keep APO usage centralized and typed - my component should not be dealing with raw URLs
  
  // getRaces(){
  //   return this.get<{results: ApiRef[] }>('/races';)
  // }
  // getRace(index: string){
  //   return this.get<Race>('/races/${index}');
  // }
}
