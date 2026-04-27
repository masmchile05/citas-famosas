import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cita } from '../../models/cita';
import { CitasService } from '../../services/citas';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss'],
  standalone: false
})
export class GestionCitasPage implements OnInit {

  // Lista donde se almacenan las citas que se muestran en pantalla
  citas: Cita[] = [];

  // Formulario reactivo para agregar nuevas citas
  formulario: FormGroup;

  constructor(
    private citasService: CitasService,
    private fb: FormBuilder
  ) {
    // Se inicializa el formulario en el constructor para evitar errores al cargar la vista
    this.formulario = this.fb.group({
      frase: ['', [Validators.required, Validators.minLength(5)]],
      autor: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  // Ciclo de vida que se ejecuta al cargar la página
  async ngOnInit() {
    await this.citasService.initDB();
    this.cargarCitas();
  }

  // Carga las citas desde el servicio
  cargarCitas() {
    this.citas = this.citasService.obtenerCitas();
  }

  // Agrega una cita si el formulario es válido
  async agregarCita() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    await this.citasService.agregarCita(this.formulario.value);
    this.formulario.reset();
    this.cargarCitas();
  }

  // Elimina una cita por su id
  async eliminarCita(id: number) {
    await this.citasService.eliminarCita(id);
    this.cargarCitas();
  }
}