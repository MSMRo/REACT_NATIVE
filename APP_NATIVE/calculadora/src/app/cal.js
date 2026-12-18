import {StyleSheet, Pressable, Text, View} from 'react-native';


export function Cal(){


    return(
        <View style = {styles.table}>
            <View style={styles.row}>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                   <Text style={styles.textoBoton}>C</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>REMOVE</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>0</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>+</Text>
                </Pressable>
            </View>
            <View style={styles.row}>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                   <Text style={styles.textoBoton}>1</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>2</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>3</Text>
                </Pressable>
                <Pressable
                    style={({ pressed }) => [
                            styles.boton,
                            pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                    ]}
                >
                    <Text style={styles.textoBoton}>-</Text>
                </Pressable>
            </View>
            <View>

            </View>
            <View>

            </View>
        </View>
        
    );
};

const styles = StyleSheet.create({
    table: {
        padding: 16,
        gap: 8, // Vertical space between rows
    },
  row: {
    flexDirection: 'row', // Horizontal layout for cells
    gap: 8,               // Horizontal space between columns
  },
  cell: {
    flex: 1,              // Makes every column equal width
    padding: 12,
    backgroundColor: '#e4e4e7',
    textAlign: 'center',
  },
  header: {
    backgroundColor: '#2563eb',
    color: '#fff',
    fontWeight: 'bold',
  },
    boton:{
        backgroundColor: '#2563eb', // 1. Color de fondo
        paddingVertical: 14,        // 2. Espacio arriba y abajo
        paddingHorizontal: 28,      //    Espacio a los lados
        borderRadius: 10,           // 3. Esquinas redondeadas
        alignItems: 'center',       // 4. Centra el texto horizontalmente
        justifyContent: 'center',   //    Centra el texto verticalmente
        flex: 1,    // 👈 LA CLAVE: todos los botones reparten el ancho en partes iguales
        // 5. Sombra (para que parezca elevado)
        elevation: 4,               // Sombra en Android
        shadowColor: '#000',        // Sombra en iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    botonPresionado: {
        opacity: 0.8,                   // 6. Se aclara un poco al tocar
        transform: [{ scale: 0.96 }],   //    Se hunde ligeramente
    },
    textoBoton: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});