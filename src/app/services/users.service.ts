
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, CreateUserDto } from '../models/user.model'; 

@Injectable({
  providedIn: 'root' 
})
export class UsersService {

  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/users';


  constructor(private http: HttpClient) { }

 
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  
  createUser(user: CreateUserDto): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}