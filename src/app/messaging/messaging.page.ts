import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonInput,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.page.html',
  styleUrls: ['./messaging.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonInput,
    IonButton,
    IonIcon
  ]
})
export class MessagingPage {

  newMessage = '';

  messages = [
    {
      sender: 'admin',
      text: 'Hello Ahmed, how is your task progress?',
      time: '09:30'
    },
    {
      sender: 'user',
      text: 'Hi! I finished Task 1, working on Task 2 now.',
      time: '09:32'
    },
    {
      sender: 'admin',
      text: 'Great job 👍 Keep going!',
      time: '09:33'
    }
  ];

  sendMessage() {
    if (this.newMessage.trim() === '') return;

    this.messages.push({
      sender: 'user',
      text: this.newMessage,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    });

    this.newMessage = '';
  }
}
