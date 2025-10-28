import { Component, OnInit, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { personCircle } from 'ionicons/icons';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clue-modal',
  templateUrl: './clue-modal.component.html',
  styleUrls: ['./clue-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ClueModalComponent  implements OnInit {

  @Input() modalType: string = '';

  constructor() {
    addIcons({ personCircle });
  }

  ngOnInit() {}
}
