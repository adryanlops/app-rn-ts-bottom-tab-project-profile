import {NavigationContainer} from '@react-navigation/native'

//contexto
import { BottonTabRoutes } from './botton-tab.routes';

//caixa de contexto 
export function Routes(){
    return (
        <NavigationContainer>
         <BottonTabRoutes />
        </NavigationContainer>
    )
}