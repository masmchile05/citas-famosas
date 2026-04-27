// Servicio encargado de manejar toda la lógica relacionada con las citas
import { Injectable } from '@angular/core';

// Importamos Capacitor para detectar la plataforma (web o móvil)
import { Capacitor } from '@capacitor/core';

// Importamos SQLite para persistencia en dispositivos móviles
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';

// Importamos el modelo de datos de la cita
import { Cita } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  // Instancia que permite crear conexiones a SQLite
  private sqlite = new SQLiteConnection(CapacitorSQLite);

  // Variable que almacenará la conexión activa a la base de datos
  private db!: SQLiteDBConnection;

  // Arreglo en memoria utilizado cuando la aplicación se ejecuta en navegador
  private citas: Cita[] = [
    { id: 1, frase: 'La vida es aquello que pasa mientras estás ocupado haciendo otros planes.', autor: 'John Lennon' },
    { id: 2, frase: 'El éxito es la suma de pequeños esfuerzos repetidos día tras día.', autor: 'Robert Collier' },
    { id: 3, frase: 'No cuentes los días, haz que los días cuenten.', autor: 'Muhammad Ali' }
  ];

  // Método que inicializa la base de datos
  async initDB() {

    // Si la app está en navegador, se evita usar SQLite para prevenir errores
    if (Capacitor.getPlatform() === 'web') {
      console.log('Modo web: usando datos en memoria');
      return;
    }

    // Se crea la conexión a la base de datos local
    this.db = await this.sqlite.createConnection(
      'citasDB',        // Nombre de la base de datos
      false,            // No es cifrada
      'no-encryption',  // Tipo de encriptación
      1,                // Versión de la base de datos
      false             // No se usa modo de solo lectura
    );

    // Se abre la conexión a la base de datos
    await this.db.open();

    // Se crea la tabla de citas si aún no existe
    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        frase TEXT,
        autor TEXT
      );
    `);

    // Se cargan los datos almacenados en SQLite al arreglo local
    await this.cargarCitas();
  }

  // Método que obtiene todas las citas desde SQLite
  async cargarCitas() {

    // Si estamos en web, no se consulta SQLite
    if (Capacitor.getPlatform() === 'web') return;

    // Se realiza una consulta SQL para obtener todas las citas
    const result = await this.db.query('SELECT * FROM citas');

    // Se asignan los resultados al arreglo en memoria
    this.citas = result.values || [];
  }

  // Retorna todas las citas disponibles
  obtenerCitas(): Cita[] {
    return this.citas;
  }

  // Retorna una cita aleatoria del arreglo
  obtenerCitaAleatoria(): Cita {
    const i = Math.floor(Math.random() * this.citas.length);
    return this.citas[i];
  }

  // Método para agregar una nueva cita
  async agregarCita(cita: Cita) {

    // En navegador se guarda solo en memoria
    if (Capacitor.getPlatform() === 'web') {
      cita.id = Date.now(); // Se genera un id único basado en el tiempo
      this.citas.push(cita);
      return;
    }

    // En dispositivo móvil se guarda en SQLite
    await this.db.run(
      'INSERT INTO citas (frase, autor) VALUES (?, ?)',
      [cita.frase, cita.autor]
    );

    // Se recargan las citas desde la base de datos
    await this.cargarCitas();
  }

  // Método para eliminar una cita por su id
  async eliminarCita(id: number) {

    // En navegador se elimina desde el arreglo
    if (Capacitor.getPlatform() === 'web') {
      this.citas = this.citas.filter(c => c.id !== id);
      return;
    }

    // En móvil se elimina desde SQLite
    await this.db.run('DELETE FROM citas WHERE id = ?', [id]);

    // Se actualiza la lista de citas
    await this.cargarCitas();
  }
}