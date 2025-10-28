
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClueModalComponent } from 'src/app/clue-modal/clue-modal.component';
import { ModalController, IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
  providers: [ModalController]
})

export class PerfilPage implements OnInit {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private modalController: ModalController) {}
  ngOnInit(): void {}

  //Verifica que los nuevos datos sean correctos y abre modales correspondientes.
  async dataVerification() {
    //Abre modal NoDataModal si no se han ingresado datos. 
    if (!this.name && !this.email && !this.password) {
      const modalNoData = await this.modalController.create({
        component: ClueModalComponent,
        componentProps: { modalType: 'NoDataModal' },
      });
      await modalNoData.present();
      return;
      //Abre modal invalidUsernameModal si el username tiene espacios.
    } else if (this.name.includes(' ')) {
      const modalinvalidUsername = await this.modalController.create({
        component: ClueModalComponent,
        componentProps: { modalType: 'invalidUsernameModal' },
      });
      await modalinvalidUsername.present();
      //Abre modal invalidPasswordModal si la contraseña no tiene al menos 8 caracteres.
    } else if (this.password.length < 8) {
      const modalinvalidPassword = await this.modalController.create({
        component: ClueModalComponent,
        componentProps: { modalType: 'invalidPasswordModal' },
      });
      await modalinvalidPassword.present();
      //Abre modal changesSavedModal si los datos han sido guardados.
    } else {
      const modalchangesSaved = await this.modalController.create({
        component: ClueModalComponent,
        componentProps: { modalType: 'changesSavedModal' },
      });
      await modalchangesSaved.present();
    }
  }
}