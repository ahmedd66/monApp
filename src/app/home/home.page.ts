import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonMenuButton, IonButtons, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonProgressBar, IonButton, IonMenu, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonProgressBar,
    IonButton,
    IonMenu,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class HomePage implements OnInit {
  
  // Exemple de données pour les cards
  stats = [
    { title: 'Total Tasks', value: 12 },
    { title: 'Completed', value: 5 },
    { title: 'In Progress', value: 4 },
    { title: 'Pending', value: 3 }
  ];

  progress = 0.65; // 65% global progression

  constructor() { }

  ngOnInit() {}

}
