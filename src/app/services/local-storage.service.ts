import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  setLocal(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
  getLocal(key: string) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }


  setSessionStorage(key: string, value: any): void {
    sessionStorage.setItem(key, JSON.stringify(value));
  }
  getSessionStorage(key: string): any | null {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }
}
