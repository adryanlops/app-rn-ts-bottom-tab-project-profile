import { View, Text, ScrollView } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { styles } from "./Styles";


export default function Skills() {
    function Stars({ count }: { count: number }) {
        return (
          <View style={{ flexDirection: "row" }}>
            {[...Array(5)].map((_, i) => (
              <FontAwesome
                key={i}
                name="star"
                size={24}
                color={i < count ? "gold" : "lightgray"}
              />
            ))}
          </View>
        );
      }

  return (
    <ScrollView style={styles.focusSkill}>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>HTML:</Text>
        <Stars count={5} />
      </View>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>CSS:</Text>
        <Stars count={5} />
      </View>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>JavaScript:</Text>
        <Stars count={3} />
      </View>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>Git/GitHub:</Text>
        <Stars count={5} />
      </View>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>TypeScript:</Text>
        <Stars count={3} />
      </View>
      <View style={styles.boxSkill}>
        <Text style={styles.textSkill}>ReactNative:</Text>
        <Stars count={3} />
      </View>
    </ScrollView>
  );
}
