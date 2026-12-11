import {
  Component,
  ElementRef,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit,
  OnInit
} from '@angular/core';

import { Coches } from '../../interfaces/coches';

import {
  IonCard,
  IonItem,
  IonLabel,
  IonCardHeader,
  IonCardTitle,
  GestureController,
  AlertController,
  IonBadge
} from '@ionic/angular';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-car-item',
  templateUrl: './car-item.component.html',
  styleUrls: ['./car-item.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonItem,
    IonLabel,
    IonCardHeader,
    IonCardTitle,
    IonBadge
  ]
})
export class CarItemComponent implements OnInit, AfterViewInit {

  @Input() coche!: Coches;

  @Output() eliminar = new EventEmitter<number>();

  @ViewChild('card', { read: ElementRef })
  card!: ElementRef;

  constructor(
    private gestureCtrl: GestureController,
    private alertController: AlertController
  ) { }

  ngOnInit() { }

  ngAfterViewInit() {

    const gesture = this.gestureCtrl.create({
      el: this.card.nativeElement,
      gestureName: 'swipe-delete',
      threshold: 0,

      onStart: () => {
        this.card.nativeElement.style.transition = 'none';
        this.card.nativeElement.style.transform = 'scale(1)';
      },

      onMove: ev => {

        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform =
            `translateX(${ev.deltaX}px) scale(1)`;
        }

      },

      onEnd: ev => {

        const width = this.card.nativeElement.offsetWidth;

        if (ev.deltaX < -(width * 0.3)) {

          this.restaurarCard();

          this.confirmarEliminacion();

        } else {

          this.restaurarCard();

        }

      }
    });

    gesture.enable(true);
  }

  restaurarCard() {

    this.card.nativeElement.style.transition =
      'transform 0.2s ease-out';

    this.card.nativeElement.style.transform =
      'translateX(0px) scale(1)';

    setTimeout(() => {
      this.card.nativeElement.style.transition = '';
      this.card.nativeElement.style.transform = '';
    }, 200);

  }

  async confirmarEliminacion() {

    const alert = await this.alertController.create({
      header: '¿Eliminar coche?',
      message: `¿Estás seguro de que quieres eliminar el ${this.coche.marca} ${this.coche.modelo}?`,
      backdropDismiss: false,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'confirm'
        }
      ]
    });

    await alert.present();

    const { role } = await alert.onDidDismiss();

    if (role === 'confirm') {
      this.eliminar.emit(this.coche.id);
    }

  }

}