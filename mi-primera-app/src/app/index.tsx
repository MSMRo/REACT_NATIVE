import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  // 1. Estados: uno para el número y otro para saber si está activo
  const [contador, setContador] = useState(0);
  const [estaActivo, setEstaActivo] = useState(false);

  // 2. Efecto que controla el intervalo de tiempo
  useEffect(() => {
    let intervalo = null;

    if (estaActivo) {
      // Incrementa el contador cada 1000 ms (1 segundo)
      intervalo = setInterval(() => {
        setContador((valorAnterior) => valorAnterior + 1);
      }, 1000);
    } else {
      // Si se pausa, limpia el intervalo
      clearInterval(intervalo);
    }

    // Limpieza automática cuando el componente se desmonta o cambia el estado
    return () => clearInterval(intervalo);
  }, [estaActivo]);

  // Función para alternar entre Iniciar y Pausar
  const alternarContador = () => {
    setEstaActivo(!estaActivo);
  };

  // Función opcional para volver a cero
  const reiniciarContador = () => {
    setEstaActivo(false);
    setContador(0);
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.etiqueta}>Contador:</Text>
      
      {/* Texto que va contando */}
      <Text style={styles.numero}>{contador}</Text>

      {/* Botón principal (Iniciar / Pausar) */}
      <TouchableOpacity 
        style={[styles.boton, estaActivo ? styles.botonPausa : styles.botonInicio]} 
        onPress={alternarContador}
      >
        <Text style={styles.textoBoton}>
          {estaActivo ? 'Pausar' : 'Empezar a contar'}
        </Text>
      </TouchableOpacity>

      {/* Botón secundario para reiniciar (solo aparece si el contador es mayor a 0) */}
      {contador > 0 && (
        <TouchableOpacity style={styles.botonReiniciar} onPress={reiniciarContador}>
          <Text style={styles.textoReiniciar}>Reiniciar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// 3. Estilos básicos
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  etiqueta: {
    fontSize: 20,
    color: '#555',
    marginBottom: 10,
  },
  numero: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 40,
  },
  boton: {
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 12,
    elevation: 3, // Sombra en Android
  },
  botonInicio: {
    backgroundColor: '#2563EB', // Azul
  },
  botonPausa: {
    backgroundColor: '#DC2626', // Rojo
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  botonReiniciar: {
    marginTop: 20,
    padding: 10,
  },
  textoReiniciar: {
    color: '#64748B',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});