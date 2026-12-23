import { inject, Injectable } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';
import { ConfirmInterface } from '@core/interfaces/confirm.interface';
import { ConfirmModalComponent } from '@shared/components/confirm-modal/confirm-modal.component';

@Injectable({
  providedIn: 'root',
})
export class ConfirmModalService {
  private activeModal?: HTMLIonModalElement;
  private readonly modalController = inject(ModalController);

  async show(data: ConfirmInterface): Promise<void> {
    // Evita múltiples modales apilados
    if (this.activeModal) {
      await this.activeModal.dismiss();
    }

    const modal = await this.modalController.create({
      component: ConfirmModalComponent,
      componentProps: {
        confirmData: data,
      },
      backdropDismiss: true,
      cssClass: 'error-modal error-modal-high',
    });

    this.activeModal = modal;
    await modal.present();

    // Limpieza automática al cerrar (sin bloquear al llamador)
    modal.onDidDismiss().then(() => {
      if (this.activeModal === modal) {
        this.activeModal = undefined;
      }
    });
  }

  async dismiss(): Promise<void> {
    if (this.activeModal) {
      await this.activeModal.dismiss();
      this.activeModal = undefined;
    }
  }
}
