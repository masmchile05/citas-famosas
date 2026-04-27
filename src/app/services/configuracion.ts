// Importamos Injectable para crear un servicio reutilizable
import { Injectable } from '@angular/core';

// Importamos Preferences para guardar datos simples de forma persistente
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {

  // Clave con la que se guardará el valor en Preferences
  private key = 'permitir_borrar';

  // Guarda la preferencia del usuario
  async guardarPermiso(valor: boolean) {
    await Preferences.set({
      key: this.key,
      value: JSON.stringify(valor)
    });
  }

  // Recupera la preferencia guardada
  async obtenerPermiso(): Promise<boolean> {
    const data = await Preferences.get({ key: this.key });

    // Si no existe configuración guardada, retorna false por defecto
    if (data.value === null) {
      return false;
    }

    // Convierte el texto guardado nuevamente a boolean
    return JSON.parse(data.value);
  }
}