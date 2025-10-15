import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users.service'; 
import { User } from '../../models/user.model'; 
import { MaterialModule } from '../../shared/material.module'; 

@Component({
  selector: 'app-user-list',
  standalone: true, 
  imports: [
    CommonModule,
    MaterialModule 
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})

export class UserListComponent implements OnInit {

  users: User[] = []; 

  constructor(private usersService: UsersService) {}

  
  ngOnInit(): void {
    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('Error fetching users:', err);
      }
    });
  }
}