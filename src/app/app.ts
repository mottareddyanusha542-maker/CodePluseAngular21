import { Component, computed, OnInit, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Core/Components/navbar/navbar';

@Component({
  imports: [RouterOutlet,Navbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App  {
  protected readonly title = signal('CodePulse');
 
  
}
