import {Image, View, Text} from 'react-native';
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
});