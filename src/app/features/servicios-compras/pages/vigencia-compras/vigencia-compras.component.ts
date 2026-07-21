import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-vigencia-compras',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, LayoutOperacionComponent, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './vigencia-compras.component.html',
  styleUrl: './vigencia-compras.component.css'
})
export class VigenciaComprasComponent {
  config: EntelTvOperacion = {
    titulo: 'Consulta la vigencia y los paquetes comprados',
    icono: 'search',
    volverA: '/servicios-compras',
    pasos: [{ etiqueta: 'Ingresa tus datos', activo: true }]
  };

  form = new FormGroup({
    instancia: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  constructor(private router: Router) {}

  consultar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // TODO: conectar con endpoint real de vigencia y detalle de compras.
    this.router.navigate(['/servicios-compras']);
  }

  cancelar(): void {
    this.router.navigate(['/servicios-compras']);
  }
}
