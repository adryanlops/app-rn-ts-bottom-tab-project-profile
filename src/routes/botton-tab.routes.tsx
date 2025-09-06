import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/Home/HomeScreen";
import SkillScreen from "../screens/Profile/ProfileScreen";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const { Navigator, Screen} = createBottomTabNavigator();

export function BottonTabRoutes(){
    return (
        <Navigator>
            <Screen 
                name="Home" 
                component={HomeScreen} 
                options={{
                    tabBarActiveTintColor: '#808000',
                    tabBarIcon:({color, size}) => (<MaterialCommunityIcons 
                        name="home"
                        color={color}
                        size={size} />
                    )
                }}/>

            <Screen 
                name="Profile" 
                component={SkillScreen}
                options={{
                    tabBarActiveTintColor: '#808000',
                    tabBarIcon:({color, size}) => (<MaterialCommunityIcons 
                        name="account"
                        color={color}
                        size={size} />
                    )
                    }}  
                />
        </Navigator>
    )
}