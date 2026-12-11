import { Injectable } from '@angular/core';

export interface Employee {
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  getEmployees() {
    return ['Rahul', 'Priya', 'David', 'Sneha'];
  }

}

