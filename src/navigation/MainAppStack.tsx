import { createStackNavigator } from "@react-navigation/stack";
import AuthStack from "./AuthStack";
import MainAppBottomTabs from "./MainAppBottomTabs";
import CheckoutScreen from "../components/cart/CheckoutScreen";
import MyOrderScreen from "../screens/profile/MyOrderScreen";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { AppColors } from "../styles/colors";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

const Stack = createStackNavigator();

export default function MainAppStack() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [userData, setUserData] = useState<object | null>(null);

  useEffect(() => {
    onAuthStateChanged(auth, (userDataFromFirebase) => {
      if (userDataFromFirebase) {
        console.log("User is signed In");
        setUserData(userDataFromFirebase);
        setIsLoading(false);
      } else {
        console.log("User is signed out");
        setIsLoading(false);
      }
    });
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size={"large"} color={AppColors.primary} />
      </View>
    );
  }
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={userData ? "MainAppBottomTabs" : "AuthStack"}
    >
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabs} />
      <Stack.Screen
        name="CheckoutScreen"
        options={{ headerShown: true }}
        component={CheckoutScreen}
      />
      <Stack.Screen
        name="MyOrderScreen"
        options={{ headerShown: true, headerTitle: "My Orders" }}
        component={MyOrderScreen}
      />
    </Stack.Navigator>
  );
}
