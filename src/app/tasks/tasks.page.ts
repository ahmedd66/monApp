import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonBadge,
  IonProgressBar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBadge,
    IonProgressBar
  ]
})
export class TasksPage implements OnInit {

  tasks = [
    {
      title: 'Design Login Page',
      description: 'Create modern login UI for mobile app',
      status: 'Completed',
      progress: 1
    },
    {
      title: 'Tasks API Integration',
      description: 'Connect tasks with backend API',
      status: 'In Progress',
      progress: 0.6
    },
    {
      title: 'Notifications System',
      description: 'Display real-time notifications',
      status: 'Pending',
      progress: 0.2
    }
  ];

  constructor() {}

  ngOnInit() {}

}
