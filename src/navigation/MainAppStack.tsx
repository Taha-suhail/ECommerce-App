import { createStackNavigator } from "@react-navigation/stack";
import AuthStack from "./AuthStack";
import MainAppBottomTabs from "./MainAppBottomTabs";
import CheckoutScreen from "../components/cart/CheckoutScreen";
import MyOrderScreen from "../screens/profile/MyOrderScreen";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { AppColors } from "../styles/colors";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../config/firebase";
import WaitingForApproval from "../screens/ApprovalScreen/WaitingForApproval";
import { doc, getDoc } from "firebase/firestore";
const Stack = createStackNavigator();

export default function MainAppStack() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<
    "AuthStack" | "MainAppBottomTabs" | "ApprovalScreen"
  >("AuthStack");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Fetch user document
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.isApproved === true) {
              setInitialRoute("MainAppBottomTabs");
            } else {
              setInitialRoute("ApprovalScreen");
            }
          } else {
            console.warn("User document not found.");
            setInitialRoute("AuthStack");
          }
        } catch (err) {
          console.error("Error checking approval status:", err);
          setInitialRoute("AuthStack");
        }
      } else {
        setInitialRoute("AuthStack");
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={initialRoute}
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
      <Stack.Screen
        name="ApprovalScreen"
        options={{ headerShown: false, headerTitle: "Approval Screen" }}
        component={WaitingForApproval}
      />
    </Stack.Navigator>
  );
}
