import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ILoginResponse } from "./login-response.model";
import { ILoginPayload } from "./login-payload.model";

@Injectable({
    providedIn: "root"
})
export class AuthService{
    http = inject(HttpClient);

    private login(payload: ILoginPayload): Observable<ILoginResponse>{
        return this.http.post<ILoginResponse>("login", payload);
    }
}