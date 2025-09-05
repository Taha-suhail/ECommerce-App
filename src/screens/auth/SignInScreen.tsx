import { Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import AppSafeView from "../../components/views/AppSafeView";
import { SharedPaddingHorizontal } from "../../styles/sharedStyles";
import { IMAGES } from "../../constants/images-path";
import { s, vs } from "react-native-size-matters";
import AppTextInput from "../../components/inputs/AppTextInput";
import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
import { useNavigation } from "@react-navigation/native";
import { useForm } from "react-hook-form";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";
import { doc, getDoc } from "firebase/firestore";
const schema = yup.object({
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be atleast 6 characters"),
});
type formData = yup.InferType<typeof schema>;
const SignInScreen = () => {
  const dispatch = useDispatch();
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();
  const login = async (data: formData) => {
    try {
      const userCreds = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      showMessage({
        type: "success",
        message: "Login Successful",
      });

      const uid = userCreds.user.uid;
      dispatch(setUserData({ uid }));

      //  Manually check approval status right now
      const userDocRef = doc(db, "users", uid);
      const userSnap = await getDoc(userDocRef);

      if (userSnap.exists()) {
        const isApproved = userSnap.data().isApproved;
        if (isApproved) {
          // if true
          navigation.replace("MainAppBottomTabs");
        } else {
          //false
          navigation.replace("ApprovalScreen");
        }
      } else {
        showMessage({
          type: "danger",
          message: "User record not found in database",
        });
      }
    } catch (error: any) {
      let errorMessage = "";
      console.log("❌ login error:", error.code);

      if (error.code === "auth/invalid-credential") {
        errorMessage = "Invalid Email or Password";
      } else if (error.code === "auth/user-not-found") {
        errorMessage = "User not found";
      } else {
        errorMessage = "Some error occurred. Please try again later.";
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
        placeholder="Email"
        control={control}
        name="email"
      />
      <AppTextInputController
        placeholder="Password"
        secureTextEntry
        name="password"
        control={control}
      />
      <AppText style={styles.appName}>Smart E-Commerce</AppText>
      <AppButton title="Login" onPress={handleSubmit(login)} />
      <AppButton
        title="Sign Up"
        style={styles.registerBtn}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignUpScreen")}
      />
    </AppSafeView>
  );
};

export default SignInScreen;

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
  registerBtn: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.primary,
    marginTop: vs(15),
  },
});
