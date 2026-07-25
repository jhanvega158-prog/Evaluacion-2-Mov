import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import WelcomeScreen from '../screens/WelcomeScreen'
import LoginScreen from '../screens/LoginScreen'
import RegistroScreen from '../screens/RegistroScreen'
import GuardarScreen from '../screens/GuardarScreen'
import LeerScreen from '../screens/LeerScreen'
import PerfilScreen from '../screens/PerfilScreen'

const Stack = createStackNavigator()
const Tab = createMaterialTopTabNavigator()

function MyStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Registro" component={RegistroScreen} />
            <Stack.Screen name="Tabs" component={MyTabs} />
        </Stack.Navigator>
    )
}

function MyTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Operaciones" component={GuardarScreen} />
            <Tab.Screen name="Historial" component={LeerScreen} />
            <Tab.Screen name="Perfil" component={PerfilScreen} />
        </Tab.Navigator>
    )
}

export default function MainNavigator() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}