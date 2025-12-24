import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonIcon
} from '@ionic/angular/standalone';

import { notificationsOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonIcon
  ]
})
export class NotificationsPage {

  notifications = [
    {
      title: 'New Task Assigned',
      message: 'You have been assigned a new task.',
      time: '2 min ago',
      isNew: true
    },
    {
      title: 'Task Updated',
      message: 'Task "UI Design" has been updated.',
      time: '1 hour ago',
      isNew: true
    },
    {
      title: 'Task Completed',
      message: 'Your task has been marked as completed.',
      time: 'Yesterday',
      isNew: false
    }
  ];

  constructor() {
    addIcons({ notificationsOutline });
  }
}
