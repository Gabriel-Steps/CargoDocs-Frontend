import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-input-component',
  styleUrl: './input-component.scss',
  templateUrl: './input-component.html',
})
export class InputComponent {

  @Input() control!: FormControl<string>;
  @Input() type: 'text' | 'email' | 'password' | 'number' = 'text';
  @Input() placeholder: string = '';
  @Input() label = '';
  @Input() icon = '';
  @Input() disabled = false;
  @Input() required:boolean = false;
}
