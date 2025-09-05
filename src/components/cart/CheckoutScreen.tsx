import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSafeView from "../views/AppSafeView";
import {
  commonStyles,
  SharedPaddingHorizontal,
} from "../../styles/sharedStyles";
import AppTextInput from "../inputs/AppTextInput";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppButton from "../buttons/AppButton";
import AppTextInputController from "../inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { shippingFee, taxes } from "../../constants/constants";
import { addDoc, collection, doc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";
import { emptyCart } from "../../store/reducers/CartSlice";

const schema = yup
  .object({
    fullName: yup
      .string()
      .required("Name is required")
      .min(3, "Name must be atleast 3 character"),

    phoneNumber: yup
      .string()
      .required("Phone number is required")
      .matches(/^[0-9]+$/, "Must be only digits")
      .min(10, "Phone number must be atleast 10 digits"),

    address: yup
      .string()
      .required("Address is required")
      .min(10, "Address must be atleast 15 characters"),
  })
  .required();
type formData = yup.InferType<typeof schema>;
const CheckoutScreen = () => {
  const { items } = useSelector((state: RootState) => state.CartSlice);
  const { userData } = useSelector((state: RootState) => state.userSlice);
  const totalProductSum = items.reduce((acc, curr) => curr.sum + acc, 0);
  const totalPrice = totalProductSum + taxes + shippingFee;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });
  const saveOrder = async (formData: formData) => {
    if (!userData?.uid) {
      console.log("❌ UID is missing in userData:", userData);
      showMessage({
        type: "danger",
        message: "User not logged in properly. Try again.",
      });
      return;
    }
    try {
      const orderBody = {
        ...formData,
        items,
        totalProductSum,
        createdAt: new Date(),
        totalPrice,
      };
      const userOrderRef = collection(
        doc(db, "users", userData?.uid),
        "orders"
      );
      await addDoc(userOrderRef, orderBody);
      const ordersRef = collection(db, "orders");
      await addDoc(ordersRef, orderBody);
      showMessage({ type: "success", message: "Order Placed Succesfully" });
      navigation.goBack();
      dispatch(emptyCart());
    } catch (error) {
      console.log("Some error occured");
      showMessage({
        type: "danger",
        message: "Some Error Occured please try again later",
      });
    }
    console.log(formData);
  };
  console.log("The user data is", JSON.stringify(userData, null, 3));
  return (
    <AppSafeView>
      <View style={{ padding: SharedPaddingHorizontal }}>
        <View style={styles.inputContainer}>
          <AppTextInputController
            control={control}
            name={"fullName"}
            placeholder="Full Name"
            keyboardType="email-address"
          />
          <AppTextInputController
            control={control}
            name={"phoneNumber"}
            placeholder="Phone Number"
          />
          <AppTextInputController
            control={control}
            name={"address"}
            placeholder="Address"
          />
        </View>
      </View>
      <View style={styles.bottomButtonContainer}>
        <AppButton title="Confirm" onPress={handleSubmit(saveOrder)} />
      </View>
    </AppSafeView>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  inputContainer: {
    ...commonStyles.shadow,
    padding: s(8),
    borderRadius: s(8),
    backgroundColor: AppColors.white,
    paddingTop: vs(15),
  },
  bottomButtonContainer: {
    paddingHorizontal: SharedPaddingHorizontal,
    width: "100%",
    position: "absolute",
    bottom: 0,
    borderTopWidth: 1,
    borderColor: AppColors.lightGray,
    paddingVertical: vs(10),
  },
});
