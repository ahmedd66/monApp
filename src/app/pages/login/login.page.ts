import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonInput, IonText, IonItem, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, 
    CommonModule,
    FormsModule,
    IonContent,
  
    IonButton,
    IonInput,
    IonText
  ]
})
export class LoginPage {

  email: string = '';
  password: string = '';

  constructor() { }

  login() {
    console.log('Email:', this.email);
    console.log('Password:', this.password);
    // Ici tu peux ajouter la logique API plus tard
  }
}
