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
  GestureController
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
    IonCardTitle
  ]
})
export class CarItemComponent implements OnInit, AfterViewInit {

  @Input() coche!: Coches;

  @Output() eliminar = new EventEmitter<number>();

  @ViewChild('card', { read: ElementRef })
  card!: ElementRef;

  constructor(private gestureCtrl: GestureController) {}

  ngOnInit() {}

  ngAfterViewInit() {

    const gesture = this.gestureCtrl.create({
      el: this.card.nativeElement,
      gestureName: 'swipe-delete',
      threshold: 0,

      onMove: ev => {

        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform =
            `translateX(${ev.deltaX}px)`;
        }

      },

      onEnd: ev => {

        const width = this.card.nativeElement.offsetWidth;

        if (ev.deltaX < -(width * 0.3)) {

          this.card.nativeElement.style.transition =
            'transform 0.3s ease-out';

          this.card.nativeElement.style.transform =
            'translateX(-100%)';

          setTimeout(() => {
            this.eliminar.emit(this.coche.id);
          }, 300);

        } else {

          this.card.nativeElement.style.transition =
            'transform 0.2s ease-out';

          this.card.nativeElement.style.transform =
            'translateX(0px)';

        }

      }
    });

    gesture.enable(true);
  }

}