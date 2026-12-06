import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button-component',
  styleUrl: './button-component.scss',
  templateUrl: './button-component.html',
})

export class ButtonComponent {
  
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  
  @Input() variant: 'primary' | 'secondary' = 'primary';

  @Input() disabled = false;

  @Input() loading = false;

  @Output() clicked = new EventEmitter<void>();
}
