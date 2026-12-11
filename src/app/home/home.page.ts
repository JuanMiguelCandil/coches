import {
  Component,
  ChangeDetectorRef,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import {
  IonCardHeader,
  IonContent,
  IonRow,
  IonCol,
  IonGrid,
  IonList,
  IonCard,
  IonItem,
  IonInput,
  IonButton,
  IonSkeletonText,
  IonCheckbox,
  IonLabel,
  AnimationController,
  Animation,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/angular';
import { Coches } from '../interfaces/coches';
import { CarItemComponent } from '../components/car-item/car-item.component';
import { HeaderComponent } from '../components/header/header.component';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';
import { FormsModule } from '@angular/forms';
import { ToastController, AlertController, ModalController } from '@ionic/angular';
import { DetalleModalComponent } from '../components/detalle-modal/detalle-modal.component';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonCardHeader,
    IonContent,
    CarItemComponent,
    HeaderComponent,
    CommonModule,
    IonRow,
    IonCol,
    IonGrid,
    IonCard,
    IonList,
    IonItem,
    IonInput,
    IonButton,
    FormsModule,
    IonCheckbox,
    IonLabel,
    IonSkeletonText,
    IonFab,
    IonFabButton,
    IonIcon
  ],
})
export class HomePage implements AfterViewInit {

  public listaDeCoches: Coches[] = [];
  public cargando: boolean = true;

  nuevoCoche: Coches = {
    id: 0,
    marca: '',
    modelo: '',
    caballos: 0,
    kilometros: 0,
    fecha: 2026,
    reservado: false,
    imagen: '../../assets/img/coche.jpg'
  };

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController,
    private cdr: ChangeDetectorRef,
    private animationCtrl: AnimationController,
    private router: Router
  ) {
    addIcons({ settingsOutline });
    setTimeout(() => {
      this.listaDeCoches = [
        { id: 1, marca: 'Toyota', modelo: 'Corolla', caballos: 125, kilometros: 52400, fecha: 2020, reservado: false, imagen: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/E120_Toyota_Corolla.jpg' },
        { id: 2, marca: 'Audi', modelo: 'A3', caballos: 150, kilometros: 76800, fecha: 2019, reservado: true, imagen: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Audi_A3_Sportback_front_20090714.jpg' },
        { id: 3, marca: 'SEAT', modelo: 'Ibiza', caballos: 115, kilometros: 94200, fecha: 2018, reservado: false, imagen: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Seat_Ibiza_6J_Reference_Candywei%C3%9F.JPG' },
        { id: 4, marca: 'Honda', modelo: 'Civic', caballos: 182, kilometros: 138500, fecha: 2017, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/2014-03-04_Geneva_Motor_Show_1176.JPG/960px-2014-03-04_Geneva_Motor_Show_1176.JPG?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 5, marca: 'Volkswagen', modelo: 'Golf', caballos: 150, kilometros: 87300, fecha: 2019, reservado: true, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Volkswagen_Golf_2.0_TDI_Bluemotion_Mk7_Night_Blue_Metallic_%283%29.jpg/960px-Volkswagen_Golf_2.0_TDI_Bluemotion_Mk7_Night_Blue_Metallic_%283%29.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 6, marca: 'BMW', modelo: 'Serie 3', caballos: 190, kilometros: 162000, fecha: 2016, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/BMW_328i_F30_2012_vl.jpg/960px-BMW_328i_F30_2012_vl.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 7, marca: 'Hyundai', modelo: 'Tucson', caballos: 136, kilometros: 64100, fecha: 2021, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Hyundai_Tucson_%28NX4%29_IMG_3673.jpg/960px-Hyundai_Tucson_%28NX4%29_IMG_3673.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 8, marca: 'Peugeot', modelo: '308', caballos: 130, kilometros: 108900, fecha: 2018, reservado: true, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/2020_-_Peugeot_308_II_%28B%29_-_34.jpg/960px-2020_-_Peugeot_308_II_%28B%29_-_34.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 9, marca: 'Renault', modelo: 'Clio', caballos: 90, kilometros: 43500, fecha: 2021, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/2013_Renault_Clio_%28X98%29_TCe_90_hatchback_%282013-06-17%29_01.jpg/960px-2013_Renault_Clio_%28X98%29_TCe_90_hatchback_%282013-06-17%29_01.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 10, marca: 'Mazda', modelo: 'CX-5', caballos: 165, kilometros: 119400, fecha: 2018, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Mazda_CX5.JPG/960px-Mazda_CX5.JPG?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 11, marca: 'Kia', modelo: 'Sportage', caballos: 150, kilometros: 58700, fecha: 2020, reservado: true, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/2018_Kia_Sportage_%28QL_MY18%29_Si_wagon_%282018-11-02%29_01.jpg/960px-2018_Kia_Sportage_%28QL_MY18%29_Si_wagon_%282018-11-02%29_01.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 12, marca: 'Ford', modelo: 'Focus', caballos: 125, kilometros: 147200, fecha: 2017, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/2018_Ford_Focus_ST-Line_X_1.0.jpg/960px-2018_Ford_Focus_ST-Line_X_1.0.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 13, marca: 'Mercedes-Benz', modelo: 'Clase A', caballos: 163, kilometros: 81600, fecha: 2019, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/2018_Mercedes-Benz_A200_AMG_Line_Premium%2B_1.3_Front.jpg/960px-2018_Mercedes-Benz_A200_AMG_Line_Premium%2B_1.3_Front.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 14, marca: 'Skoda', modelo: 'Octavia', caballos: 150, kilometros: 126800, fecha: 2018, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Skoda_Octavia_II_silver_vr.jpg/960px-Skoda_Octavia_II_silver_vr.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 15, marca: 'Nissan', modelo: 'Qashqai', caballos: 140, kilometros: 91500, fecha: 2019, reservado: true, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Nissan_Qashqai_%28MSP15%29.JPG/960px-Nissan_Qashqai_%28MSP15%29.JPG?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 16, marca: 'Fiat', modelo: '500', caballos: 70, kilometros: 38900, fecha: 2021, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2004_Fiat_Trepiuno_concept.jpg/960px-2004_Fiat_Trepiuno_concept.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 17, marca: 'Volvo', modelo: 'XC40', caballos: 163, kilometros: 69300, fecha: 2020, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Volvo_XC40_1X7A6311.jpg/960px-Volvo_XC40_1X7A6311.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 18, marca: 'Dacia', modelo: 'Duster', caballos: 110, kilometros: 73400, fecha: 2019, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/2018_Dacia_Duster.jpg/960px-2018_Dacia_Duster.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 19, marca: 'Opel', modelo: 'Corsa', caballos: 100, kilometros: 55200, fecha: 2020, reservado: false, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Opel_Corsa_-_Mondial_de_l%27Automobile_de_Paris_2014_-_013.jpg/960px-Opel_Corsa_-_Mondial_de_l%27Automobile_de_Paris_2014_-_013.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' },
        { id: 20, marca: 'Cupra', modelo: 'Formentor', caballos: 150, kilometros: 34800, fecha: 2022, reservado: true, imagen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Cupra_Formentor_IMG_3800.jpg/960px-Cupra_Formentor_IMG_3800.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail' }
      ];
      this.cargando = false;
      this.cdr.detectChanges();
    }, 2000);
  }

  @ViewChild('profileCard', { read: ElementRef }) profileCard!: ElementRef;
  private animacion!: Animation;

  async mostrarToast() {
    const toast = await this.toastController.create({
      message: '¡Hola! Esto es una notificación Toast.',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: ['OK']
    });
    await toast.present();
  }

  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información',
      subHeader: 'Mensaje importante',
      message: 'Esto es una alerta que requiere atención.',
      buttons: ['Entendido']
    });
    await alert.present();
  }

  async mostrarAlertaConfirmacion() {
    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel', // Cierra la alerta sin más
          handler: () => { console.log('Cancelado'); }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            console.log('Confirmado: Elemento eliminado');
            // Aquí llamaríamos a la lógica de borrado
          }
        }
      ]
    });
    await alert.present();
  }

  async abrirModal() {
    const modal = await this.modalController.create({
      component: DetalleModalComponent
    });

    await modal.present();

    const { data, role } = await modal.onDidDismiss();

    if (role === 'confirm' && data) {
      this.listaDeCoches = [data, ...this.listaDeCoches];
      this.cdr.detectChanges();

      const toast = await this.toastController.create({
        message: '¡Coche añadido correctamente!',
        duration: 2000,
        position: 'bottom',
        color: 'success',
        buttons: ['OK']
      });

      await toast.present();
    }
  }

  ngAfterViewInit(): void {

    setTimeout(() => {

      if (this.profileCard) {

        this.animacion = this.animationCtrl
          .create()
          .addElement(this.profileCard.nativeElement)
          .duration(1200)
          .easing('cubic-bezier(0.36, 0.66, 0.04, 1)')
          .fromTo('transform', 'translateX(-300px)', 'translateX(0px)')
          .fromTo('opacity', '0', '1');

        this.animacion.play();

      }

    }, 2100);

  }

  async agregarCoche() {

    // Comprobar si el formulario está vacío o tiene datos incorrectos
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

    // Crear el nuevo coche
    const cocheParaAñadir: Coches = {
      ...this.nuevoCoche,
      id: Math.max(0, ...this.listaDeCoches.map(coche => coche.id)) + 1
    };

    this.listaDeCoches.unshift(cocheParaAñadir);

    // Limpiar el formulario
    this.nuevoCoche = {
      id: 0,
      marca: '',
      modelo: '',
      caballos: 0,
      kilometros: 0,
      fecha: 2026,
      reservado: false,
      imagen: '../../assets/img/coche.jpg'
    };

    // Mostrar Toast de confirmación
    const toast = await this.toastController.create({
      message: '¡Coche añadido correctamente!',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: ['OK']
    });

    await toast.present();

  }

  eliminarCoche(id: number) {

    this.listaDeCoches = this.listaDeCoches.filter(
      coche => coche.id !== id
    );

  }

}