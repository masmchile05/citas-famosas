// Importamos Component y OnInit desde Angular
import { Component, OnInit } from '@angular/core';

// Importamos el servicio que permite guardar y recuperar la configuración
import { ConfiguracionService } from '../../services/configuracion';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: false
})
export class ConfiguracionPage implements OnInit {

  // Variable que controla si se permite borrar citas desde el inicio
  permitirBorrar = false;

  // Inyectamos el servicio de configuración
  constructor(private configService: ConfiguracionService) {}

  // Ciclo de vida que se ejecuta al cargar la página
  async ngOnInit() {
    // Recuperamos la configuración guardada anteriormente
    this.permitirBorrar = await this.configService.obtenerPermiso();
  }

  // Método que guarda el valor del toggle cuando cambia
  async cambiarValor() {
    await this.configService.guardarPermiso(this.permitirBorrar);
  }
}