import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonButton,
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { buildOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonButton,
    IonIcon
  ]
})
export class HeaderComponent {
  @Input() titulo = 'Coches de segunda mano';
  @Input() subtitulo = '';
  @Input() logoSrc = 'assets/img/logo.jpeg';
  @Input() rutaAjustes = '/ajustes';

  constructor() {
    addIcons({ buildOutline });
  }
}