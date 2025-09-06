import { View, Text, Image, TouchableOpacity } from "react-native";
import perfil from "../../../assets/perfil.jpg";
import { styles } from "./Styles";
import Skills from "./Skills";
import { contactEmail } from "../../services/linksServices";

export default function SkillScreen() {


  return (
    <View style={styles.container}>

      <View style={styles.containerPerfil}>
        <Image source={perfil} style={styles.foto} />
        <Text style={styles.text}>Adryan Lopes</Text>
      </View>

      <View style={styles.containerSkills}>
        <Text style={[styles.textSkill, {fontSize: 20}]}>Skills</Text>

        <Skills />

      </View>
      <TouchableOpacity style={styles.contactButton} onPress={contactEmail}>
        <Text style={styles.text}>Contate-me</Text>
      </TouchableOpacity>
    </View>
  );
}
