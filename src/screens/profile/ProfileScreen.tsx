import { StyleSheet, Text, View, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import AppSafeView from "../../components/views/AppSafeView";
import HomeHeader from "../../components/headers/HomeHeader";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import { SharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppText from "../../components/texts/AppText";
import { s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { fetchUserData } from "../../config/DataServies";
import { SheetManager } from "react-native-actions-sheet";
import LanguageBottomSheet from "../../components/language/LanguageBottomSheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../../config/firebase";
import { signOut } from "@firebase/auth";

const ProfileScreen = () => {
  const [username, setUsername] = useState(" ");
  const navigation = useNavigation();
  const userId = auth.currentUser?.uid;
  const someFunction = async () => {
    const userData = await fetchUserData(userId);

    if (userData) {
      const userName = userData.username;
      setUsername(userName);
      console.log("User Name:", userName);
    }
  };
  useEffect(() => {
    someFunction();
  }, []);
  const confirmDelete = () => {
    Alert.alert(
      "Are you sure?",
      "Do you really want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: async () => {
            await AsyncStorage.removeItem("USER_DATA");
            navigation.navigate("AuthStack");

            await signOut(auth);
          },
        },
      ],
      { cancelable: true } // allows user to dismiss alert by tapping outside
    );
  };

  return (
    <AppSafeView>
      <HomeHeader needSearch={false} />
      <AppText
        variant="bold"
        style={{
          marginTop: s(10),
          fontSize: s(20),
          paddingHorizontal: SharedPaddingHorizontal + 10,
        }}
      >
        Hello, {username}
      </AppText>
      <View style={{ paddingHorizontal: SharedPaddingHorizontal }}>
        <ProfileSectionButton
          title={"My Orders"}
          onPress={() => navigation.navigate("MyOrderScreen")}
        />
        <ProfileSectionButton
          title={"Language"}
          onPress={() => SheetManager.show("LANG_SHEET")}
        />
        <LanguageBottomSheet />
        <ProfileSectionButton title={"Logout"} onPress={confirmDelete} />
      </View>
    </AppSafeView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({});
