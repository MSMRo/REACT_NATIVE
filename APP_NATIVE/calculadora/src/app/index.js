import {Image, View, Text} from 'react-native';
import { StyleSheet } from 'react-native';

export function App2(){


    return(
        <View>
            <Image
                source={{uri: "https://images.timesnownews.com/thumb/msid-156554817,thumbsize-871192,width-1280,height-720,resizemode-75/156554817.jpg"}}
                style={styles.img}
            />
            <Text style={styles.text}>
                Avengers Doomsday
            </Text>

        </View>
    );
}

const styles= StyleSheet.create({
    img:{
        width:360, 
        height:360,
    },
    text: {
        alignContent:"center",
        justifyContent: true, 
        fontSize:30,
        backgroundColor: 'rgb(0, 212, 212)',
        color: 'rgb(100,50,0)'
    },
});