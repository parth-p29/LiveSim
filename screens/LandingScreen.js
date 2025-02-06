import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/button';

function LandingScreen({ navigation }) {

    // const configureLiveStream = () => {
    //     navigation.navigate('LiveStream')
    // }

    return (
        <View style={styles.overlay}>
            
            <View style={styles.text_wrapper}>
                <Text style={styles.h1}>LiveSim 🎥</Text>
                <Text style={styles.p}>Realistic live stream simulator</Text>
            </View>

            <View style={styles.button_wrapper}>
                <View style={styles.button}>
                    <Button
                        label="Configure Live Stream"
                        func={() => navigation.navigate('Configure Your Live Stream')}
                    />
                </View>

                <View style={styles.button}>
                    <Button
                        label="See Tutorial"
                        onPress={() => navigation.navigate('LiveStream')}
                    />
                </View>
            </View>

            <View style={styles.info_wrapper}>

                <View>
                    <Text style={styles.text_style}>About</Text>
                </View>

                <View>
                    <Text style={styles.text_style}>Privacy Policy</Text>
                </View>

                <View>
                    <Text style={styles.text_style}>Terms of Service</Text>
                </View>

            </View>
        </View>
    );
}

export default LandingScreen;


const styles = StyleSheet.create({
    text_wrapper: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center',
        marginTop: 100
    },

    button_wrapper: {
        marginTop: 50
    },

    info_wrapper: {
        marginTop: 150,
        width:'80%',
        height: 250,
        borderWidth: 1, // Width of the border
        borderColor: 'white', // Color of the border
        borderRadius: 10, // Rounded corners
        borderStyle: 'solid', // Style of the border
        padding: 15,
        backgroundColor: 'white',
        display: 'flex',
    },

    text_style: {
        fontSize: 15,
        paddingBottom: 20, // Padding to space out the border from the text
        borderBottomWidth: 10, // Thickness of the bottom border
        borderBottomColor: 'black', // Color of the bottom border
        borderStyle: 'solid', // Style of the border

    },

    button: {
        margin: 10,
        borderWidth: 1, // Width of the border
        borderColor: 'black', // Color of the border
        borderRadius: 10, // Rounded corners
        borderStyle: 'solid', // Style of the border
        padding: 15,
        backgroundColor: 'white'
    },

    overlay: {
        backgroundColor: 'transparent',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    h1: {
        fontSize: 40,
        color: 'black',
        fontWeight: '700',
        letterSpacing: 2,
    },

    p: {
        fontSize: 20,
        color: 'black',
        marginTop: 10,
        fontWeight: '200'
    },
});