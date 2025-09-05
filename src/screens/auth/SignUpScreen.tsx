import { Alert, Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import AppSafeView from "../../components/views/AppSafeView";
import { SharedPaddingHorizontal } from "../../styles/sharedStyles";
import { IMAGES } from "../../constants/images-path";
import { s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
import { useNavigation } from "@react-navigation/native";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";
import { doc, setDoc } from "firebase/firestore";

const schema = yup.object({
  userName: yup
    .string()
    .required("User name is required")
    .min(5, "user name must be atleast 5 characters"),
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be atleast 6 characters"),
});
type formData = yup.InferType<typeof schema>;
const SignUpScreen = () => {
  const dispatch = useDispatch();
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const navigation = useNavigation();
  const signUp = async (data: formData) => {
    try {
      const userCreds = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      Alert.alert("User Created");
      await setDoc(
        doc(db, "users", userCreds.user.uid),
        {
          uid: userCreds.user.uid,
          email: data.email,
          username: data.userName,
          createdAt: new Date().toISOString(),
          isApproved: false,
        },
        { merge: true } // <- IMPORTANT: keeps existing fields like orders intact
      );

      const userCredsObj = {
        uid: userCreds.user.uid,
      };
      dispatch(setUserData(userCredsObj));
      navigation.replace("ApprovalScreen");
      return userCreds.user;
    } catch (error: any) {
      let errorMessage = "";

      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already in use! you can't use this email";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "The email address is invalid.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "The password is too weak.";
      } else {
        errorMessage = "An error occurred during sign-up.";
      }

      showMessage({
        type: "danger",
        message: errorMessage,
      });
    }
  };
  return (
    <AppSafeView style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.logo} />
      <AppTextInputController
        placeholder="User Name"
        name="userName"
        control={control}
      />
      <AppTextInputController
        placeholder="Email"
        name="email"
        control={control}
      />
      <AppTextInputController
        placeholder="Password"
        secureTextEntry
        name="password"
        control={control}
      />
      <AppText style={styles.appName}>Smart E-Commerce</AppText>
      <AppButton title="Create New Account" onPress={handleSubmit(signUp)} />
      <AppButton
        title="Go To Sign in"
        style={styles.SigninBtn}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignInScreen")}
      />
    </AppSafeView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: SharedPaddingHorizontal,
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
  },
  SigninBtn: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.primary,
    marginTop: vs(15),
  },
});
