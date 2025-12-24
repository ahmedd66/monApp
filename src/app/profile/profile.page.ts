import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonAvatar,
  IonItem,
  IonLabel,
  IonButton,
  IonInput,
  IonList,
  IonCard,
  IonCardContent, IonBadge } from '@ionic/angular/standalone';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonBadge, 
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonAvatar,
    IonItem,
    IonLabel,
    IonButton,
    IonInput,
    IonList,
    IonCard,
    IonCardContent
  ]
})
export class ProfilePage {

  user = {
    name: 'Ahmed Trabelsi',
    email: 'ahmed@email.com',
    role: 'User'
  };

}
