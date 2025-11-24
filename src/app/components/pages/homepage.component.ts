
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToggleService } from '../../services/toggle.service';
import { JsonPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [HttpClientModule, JsonPipe, CommonModule],
  template: `
    <h2>Bienvenue sur la page d'accueil</h2>
  

    <button (click)="launch()" class="launch-button">
      Launch
    </button>

    <button (click)="toggleVisualChange()" class="plop-button">
      plop
    </button>

    <div class="result-container" *ngIf="loadResult !== undefined">
      <h3>Résultat de la requête au chargement :</h3>
      <pre>{{ loadResult | json }}</pre>
    </div>

    <div class="result-container" *ngIf="launchResult !== undefined">
      <h3>Résultat de la requête au clic sur Launch :</h3>
      <pre>{{ launchResult | json }}</pre>
    </div>
  `,
  styles: [`
    .launch-button {
      font-size: 1.5rem;
      padding: 0.75rem 2rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .launch-button:hover {
      transform: scale(1.2);
      box-shadow: 0 0 15px 5px rgba(0, 123, 255, 0.7);
    }
    .plop-button {
      font-size: 1.2rem;
      padding: 0.5rem 1.5rem;
      margin-left: 1rem;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
    .plop-button:hover {
      background-color: #218838;
    }
    .result-container {
      margin-top: 1.5rem;
      background-color: #f8f9fa;
      border-radius: 6px;
      padding: 1rem;
      font-family: monospace;
      white-space: pre-wrap;
      word-wrap: break-word;
    }
  `],
})
export class HomepageComponent implements OnInit {
  loadResult: any;
  launchResult: any;

  constructor(private http: HttpClient, private toggleService: ToggleService) {}

  ngOnInit(): void {
    // Dummy API call on component load
    this.http.get<any>('https://jsonplaceholder.typicode.com/posts/1')
      .subscribe(
        (data: any) => this.loadResult = data,
        (error: any) => this.loadResult = { error: error.message }
      );
  }

  launch(): void {
    // Dummy API call on button click
    this.http.get<any>('https://jsonplaceholder.typicode.com/posts/2')
      .subscribe(
        (data: any) => this.launchResult = data,
        (error: any) => this.launchResult = { error: error.message }
      );
  }

  toggleVisualChange(): void {
    this.toggleService.toggle();
  }
}
