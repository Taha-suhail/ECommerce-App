import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../../config/firebase";
import { useNavigation } from "@react-navigation/native";
import HomeHeader from "../../components/headers/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyCart from "../cart/EmptyCart";
import { s, vs } from "react-native-size-matters";
import { AppFont } from "../../styles/fonts";
import { AppColors } from "../../styles/colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
const WaitingForApproval = () => {
  const navigation = useNavigation();
  const uid = auth.currentUser?.uid;
  useEffect(() => {
    if (!uid) return;

    const unsubscribe = onSnapshot(doc(db, "users", uid), (docSnap) => {
      if (docSnap.exists() && docSnap.data().isApproved === true) {
        navigation.replace("MainAppBottomTabs");
      }
    });

    return () => unsubscribe(); //eturns a function that unsubscribes (stops listening) when the component unmounts or re-renders
  }, [uid]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <HomeHeader needSearch={false} />
      <View style={styles.container}>
        <MaterialCommunityIcons
          name="shopping-outline"
          size={s(100)}
          color={AppColors.primary}
          style={styles.icon}
        />
        <AppText style={styles.title}>
          Your account is currently under review.
        </AppText>
        <AppText style={styles.subTitle}>
          Please be patient while we verify your information. You'll be granted
          access once approved. Thank you for your patience!
        </AppText>
        {/* <AppButton
          title="Start Fucking"
          styleTitle={{ fontFamily: AppFont.Bold }}
          style={styles.button}
          onPress={() => navigation.navigate("Home")}
        /> */}
      </View>
    </SafeAreaView>
  );
};

export default WaitingForApproval;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: s(28),
    fontFamily: AppFont.Bold,
    marginBottom: 10,
    color: AppColors.primary,
    textAlign: "center",
  },
  subTitle: {
    fontSize: s(16),
    textAlign: "center",
    fontFamily: AppFont.Medium,
    marginBottom: vs(20),
    color: AppColors.medGray,
  },
  button: {
    width: "80%",
  },
  icon: {
    marginBottom: vs(10),
    opacity: 0.9,
  },
});
