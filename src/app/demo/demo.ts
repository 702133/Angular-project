import { DatePipe, LowerCasePipe, NgFor, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipe } from '../reverse-pipe';

@Component({
  selector: 'app-demo',
  imports: [UpperCasePipe,DatePipe,LowerCasePipe,ReversePipe,NgIf,NgStyle,NgFor,NgSwitch,NgSwitchCase,NgSwitchDefault],
  templateUrl: './demo.html',
  styleUrl: './demo.css'
})
export class Demo {
  // name = "Adil"

  // student={
    

  // }


// isAvailable= true;

// student = [
//   {name:'Ayzan',age: 21,city:'Mumbai',country:'India'};
// ]

num1 = 10;
num2 = 20;

operation='add';


}



