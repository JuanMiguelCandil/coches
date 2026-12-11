import { Component, OnInit } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import {
  ModalController,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonCheckbox
} from '@ionic/angular';
import { Coches } from '../../interfaces/coches';

@Component({
  selector: 'app-detalle-modal',
  templateUrl: './detalle-modal.component.html',
  styleUrls: ['./detalle-modal.component.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonCheckbox
  ]
})
export class DetalleModalComponent implements OnInit {
  nuevoCoche: Coches = {
    id: 0,
    marca: '',
    modelo: '',
    caballos: 0,
    kilometros: 0,
    imagen: 'assets/img/coche.jpg',
    fecha: 2026,
    reservado: false
  };

  constructor(
    private modalController: ModalController,
    private toastController: ToastController
  ) { }

  ngOnInit() { }

  cancelar() {
    this.modalController.dismiss(null, 'cancel');
  }

  async guardar() {
    if (
      this.nuevoCoche.marca.trim() === '' ||
      this.nuevoCoche.modelo.trim() === '' ||
      this.nuevoCoche.caballos < 0 || this.nuevoCoche.caballos === null ||
      this.nuevoCoche.kilometros < 0 || this.nuevoCoche.kilometros === null ||
      this.nuevoCoche.imagen.trim() === '' ||
      this.nuevoCoche.fecha < 1900 || this.nuevoCoche.fecha > 2026 || this.nuevoCoche.fecha === null
    ) {
      const toast = await this.toastController.create({
        message: 'El formulario está vacío o contiene datos incorrectos.',
        duration: 2000,
        position: 'bottom',
        color: 'danger',
        buttons: ['OK']
      });

      await toast.present();
      return;
    }

    await this.modalController.dismiss(
      {
        ...this.nuevoCoche,
        id: Date.now(),
        imagen: this.nuevoCoche.imagen.trim() || 'assets/img/coche.jpg'
      },
      'confirm'
    );
  }
}