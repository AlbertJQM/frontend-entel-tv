import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { EntelTvOpcion } from '../../../../models/entel-tv.models';
import { OpcionCardComponent } from '../../../../shared/components/opcion-card/opcion-card.component';

@Component({
  selector: 'app-inicio-servicios',
  standalone: true,
  imports: [CommonModule, OpcionCardComponent],
  templateUrl: './inicio-servicios.component.html',
  styleUrl: './inicio-servicios.component.css'
})
export class InicioServiciosComponent {
  readonly opciones: EntelTvOpcion[] = [
    {
      titulo: 'Paquetes de fútbol',
      subtitulo: 'Solicita tu código futbolero para realizar compras.',
      etiqueta: 'Registro',
      ruta: '/servicios-compras/registro-futbol',
      icono: 'football'
    },
    {
      titulo: 'Tu número de servicio',
      subtitulo: 'Consulta instancia de TV, internet o Android TV.',
      etiqueta: 'Conoce',
      ruta: '/servicios-compras/numero-servicio',
      icono: 'check'
    },
    {
      titulo: 'Paquetes mundialeros',
      subtitulo: 'Compra paquetes con tarjetas prepago.',
      etiqueta: 'Compra',
      ruta: '/servicios-compras/compra-paquetes',
      icono: 'wallet'
    },
    {
      titulo: 'Vigencia y detalle',
      subtitulo: 'Revisa tus compras y paquetes activos.',
      etiqueta: 'Consulta',
      ruta: '/servicios-compras/vigencia-compras',
      icono: 'search'
    }
  ];
}
