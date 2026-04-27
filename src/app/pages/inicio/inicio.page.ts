// Importamos herramientas base de Angular
import { Component, OnInit } from '@angular/core';

// Importamos el modelo de datos de la cita
import { Cita } from '../../models/cita';

// Importamos el servicio que maneja las citas
import { CitasService } from '../../services/citas';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false
})
export class InicioPage implements OnInit {

  // Variable que almacenará la cita actual a mostrar
  citaActual!: Cita;

  // Inyectamos el servicio para usar sus métodos
  constructor(private citasService: CitasService) {}

  // Método del ciclo de vida que se ejecuta al iniciar la página
  async ngOnInit() {
    // Inicializamos la base de datos (o datos en memoria en navegador)
    await this.citasService.initDB();

    // Cargamos una cita aleatoria al iniciar
    this.cargarCitaAleatoria();
  }

  // Método que obtiene una cita aleatoria desde el servicio
  cargarCitaAleatoria() {
    this.citaActual = this.citasService.obtenerCitaAleatoria();
  }
}