import { Login } from "@/screens/Login";
import { Register } from "@/screens/Register";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

export type PublicStackParamList = { //colocando as rotas públicas
    Login: undefined;
    Register: undefined;
}

export const NavigationRoutes = () => {
    const PublicStack = createStackNavigator<PublicStackParamList>()

    return (
        <NavigationContainer>
            <PublicStack.Navigator
                screenOptions={{
                    headerShown: false, //ocultando o header da tela
                }}
            >
                <PublicStack.Screen name="Login" component={Login} />
                <PublicStack.Screen name="Register" component={Register} />
            </PublicStack.Navigator>
        </NavigationContainer>
    )
}