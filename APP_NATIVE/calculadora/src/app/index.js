import {Pressable, Image, View, Text} from 'react-native';
import { StyleSheet } from 'react-native';

export function App2(){


    return(
        <View style={styles.main}>
            <Image
                source={{uri: "https://images.timesnownews.com/thumb/msid-156554817,thumbsize-871192,width-1280,height-720,resizemode-75/156554817.jpg"}}
                style={styles.img}
            />
            <Text style={styles.text}>
                Avengers Doomsday
            </Text>

            <Pressable
                onPress={()=>alert("tocaste el boton")}            
                style={({ pressed }) => [
                        styles.boton,
                        pressed && styles.botonPresionado, // Se activa mientras mantienes el dedo encima
                        ]}
            >
                <Text style={styles.textoBoton}>Boton1</Text>
            </Pressable>

        </View>
    );
}

const styles= StyleSheet.create({
    main:{
        backgroundColor: "rgb(84, 231, 145)"
    },
    img:{
        width:360, 
        height:360,
    },
    text: {
        alignContent:"center",
        textAlign: "center",
        fontSize:30,
        backgroundColor: 'rgb(122, 161, 161)',
        color: 'rgb(56, 11, 219)'
    },
    boton:{
        backgroundColor: '#2563eb', // 1. Color de fondo
        paddingVertical: 14,        // 2. Espacio arriba y abajo
        paddingHorizontal: 28,      //    Espacio a los lados
        borderRadius: 10,           // 3. Esquinas redondeadas
        alignItems: 'center',       // 4. Centra el texto horizontalmente
        justifyContent: 'center',   //    Centra el texto verticalmente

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