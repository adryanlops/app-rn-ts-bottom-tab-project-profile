import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        backgroundColor: "#A36361",
        flex:1,
        alignItems: 'center',
        justifyContent: 'space-evenly',
    },
    perfil:{
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 50,
    },
    foto:{
        borderRadius: 100,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,  
        elevation: 6,
    },
    linksBox:{

        flex: 1,
        justifyContent: 'space-evenly',
        marginBottom: 100,
    },
    link:{
        paddingHorizontal: 100,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderRadius: 15,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.25,
        shadowRadius: 6,  
        elevation: 6,
    }, 
    text: {
        fontSize: 20,
        fontWeight: "bold",
        fontFamily: 'System',
        color: "#fff",
        textShadowColor: "#000", 
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 2,
    }
})