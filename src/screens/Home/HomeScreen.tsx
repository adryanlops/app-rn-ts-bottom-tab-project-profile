import { View, Text, Image, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "./Styles";
import perfil from '../../../assets/perfil.jpg'
import { linkedinLink, instagramkLink, githubkLink, contactEmail } from "../../services/linksServices";


export default function HomeScreen() {

    return(
        <View style={styles.container}> 
            <View style={styles.perfil}> 
                <Image 
                    source={perfil} 
                    style={styles.foto}/>
                <Text style={styles.text}>Adryan Lopes</Text>
            </View>

            <View style={styles.linksBox}> 

                <TouchableOpacity 
                    style={styles.link}
                    onPress={linkedinLink}>
                    <Text style={{
                        fontSize: 20, 
                        textAlign: "center"}}> LinkedIn </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.link}
                    onPress={instagramkLink}>
                    <Text style={{
                        fontSize: 20, 
                        textAlign: "center"}}> Instagram </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.link}
                    onPress={githubkLink}>
                    <Text style={{
                        fontSize: 20, 
                        textAlign: "center"}}> GitHub </Text>
                </TouchableOpacity> 

            </View> 

            <StatusBar style="auto"/>
        </View> 
    )
}