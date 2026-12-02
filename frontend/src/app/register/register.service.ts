import { HttpClient } from '@angular/common/http';
import {Injectable} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RegisterService {
    private _url = 'http://localhost:8000/user/signup';

    constructor(private _http: HttpClient){

    }

    register(userData:object){
      return this._http.post<any>(this._url,userData);
    }
}
