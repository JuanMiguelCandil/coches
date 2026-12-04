import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-detalle-modal',
  templateUrl: './detalle-modal.component.html',
  styleUrls: ['./detalle-modal.component.scss'],
  standalone: true
})
export class DetalleModalComponent  implements OnInit {
  @Input() mensaje: string = '';

  constructor(private modalController: ModalController) { }

  cerrar() {
    this.modalController.dismiss({ leido: true }, 'confirm');
  }

  ngOnInit() {}

}