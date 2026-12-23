import { Component, inject, Input } from '@angular/core';
import { ConfirmInterface } from '@app/core/interfaces/confirm.interface';
import { ToastType } from '@app/core/types/toast.types';
import { IonHeader, IonContent, ModalController } from '@ionic/angular/standalone';
import {
  CircleAlert,
  CircleCheck,
  CircleX,
  InfoIcon,
  LucideAngularModule,
  LucideIconData,
} from 'lucide-angular';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss'],
  imports: [IonHeader, LucideAngularModule, IonContent],
  standalone: true,
})
export class ConfirmModalComponent {
  protected readonly circleCheckIcon = CircleCheck;
  protected readonly circleXIcon = CircleX;
  protected readonly circleAlertIcon = CircleAlert;
  protected readonly circleInfoIcon = InfoIcon;

  private readonly modalController = inject(ModalController);

  @Input() confirmData!: ConfirmInterface;

  iconByConfirmType: Record<ToastType, LucideIconData> = {
    success: this.circleCheckIcon,
    error: this.circleXIcon,
    warning: this.circleAlertIcon,
    info: this.circleInfoIcon,
  };

  dismiss(): void {
    this.modalController.dismiss();
  }
}
