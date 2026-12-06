import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { LoginRequestDto, ResponseAccessDto } from '../../../models/authModels';
import { Observable } from 'rxjs';
import { ResponseApi } from '../../../models/apiModels';

@Service()
export class AuthService {

    private http = inject(HttpClient);
    private apiUrl = 'caminho-api';

    onLogin(loginRequest: LoginRequestDto): Observable<ResponseApi<ResponseAccessDto>>{
        return this.http.post<ResponseApi<ResponseAccessDto>>(`${this.apiUrl}/login`, loginRequest);
    }
}
