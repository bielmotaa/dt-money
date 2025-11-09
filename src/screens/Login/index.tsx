import { View, Text, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { PublicStackParamList } from "@/routes";

export function Login() {
    const navigation = useNavigation<StackNavigationProp<PublicStackParamList>>();
    return (
        <View className="flex-1 items-center ">
            <Text >Login Screen</Text>
            <Button title="Register" onPress={() => navigation.navigate("Register")} />
        </View>
    )
}