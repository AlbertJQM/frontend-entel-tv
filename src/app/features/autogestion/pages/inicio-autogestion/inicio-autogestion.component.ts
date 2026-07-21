import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { EntelTvOpcion } from '../../../../models/entel-tv.models';
import { OpcionCardComponent } from '../../../../shared/components/opcion-card/opcion-card.component';

@Component({
  selector: 'app-inicio-autogestion',
  standalone: true,
  imports: [CommonModule, OpcionCardComponent],
  templateUrl: './inicio-autogestion.component.html',
  styleUrl: './inicio-autogestion.component.css'
})
export class InicioAutogestionComponent {
  readonly opciones: EntelTvOpcion[] = [
    {
      titulo: 'Cambio de contraseña',
      subtitulo: 'Actualiza tu clave y úsala en todos tus dispositivos.',
      etiqueta: 'Autogestión',
      ruta: '/autogestion/cambio-contrasena',
      icono: 'password'
    },
    {
      titulo: 'Reenvío de contraseña',
      subtitulo: 'Recibe nuevamente tus credenciales de acceso.',
      etiqueta: 'Autogestión',
      ruta: '/autogestion/reenvio-contrasena',
      icono: 'check'
    },
    {
      titulo: 'Cambio de licencias',
      subtitulo: 'Distribuye licencias móviles, web y Android TV.',
      etiqueta: 'Autogestión',
      ruta: '/autogestion/cambio-licencias',
      icono: 'gear'
    },
    {
      titulo: 'Cambio de dispositivos',
      subtitulo: 'Consulta y administra dispositivos asociados.',
      etiqueta: 'Autogestión',
      ruta: '/autogestion/cambio-dispositivos',
      icono: 'device'
    }
  ];
}
