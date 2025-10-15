export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
}


export interface CreateUserDto {
  name: string;
  username: string;
  email: string;
}