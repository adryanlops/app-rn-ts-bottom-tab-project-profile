import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    container:{
        flex: 1,
    },
    containerPerfil:{
        flex: 1,
        justifyContent: 'space-evenly',
        alignItems: 'center',
        backgroundColor: '#A36361',
        paddingBottom: 100,
    },
    foto:{
        borderRadius: 100,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,  
        elevation: 6,
    },
    text: {
        fontSize: 18,
        fontWeight: "bold",
        fontFamily: 'System',
        color: "#fff",
        textShadowColor: "#000", 
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 2,
    },containerSkills:{
        justifyContent: 'center',
        alignItems: 'center',
    },boxSkill:{
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        resizeMode: 'contain',
    }, textSkill:{
        marginRight: 15,
        fontWeight: 'bold',
        fontSize: 15,
    }, focusSkill:{
        height: 250,
    }, contactButton:{
        padding: 10,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#86895D",
    }
})