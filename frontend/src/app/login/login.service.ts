import { HttpClient } from '@angular/common/http';
import { Injectable} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoginService {
    private _url = 'http://localhost:8000/user/login';
    constructor(private _http: HttpClient){}

    login(userData: object){
        return this._http.post<any>(this._url,userData,{ withCredentials: true });
    }
}
