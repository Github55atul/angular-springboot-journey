import { Component, OnInit } from '@angular/core';
import { CounterComponent } from './components/counter/counter.component';  // ← ye line add

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterComponent],               // ← ye line add (sabse important)
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentTime: string = '';

  ngOnInit() {
    setInterval(() => {
      this.currentTime = new Date().toLocaleTimeString('en-IN');
    }, 1000);
  }
}