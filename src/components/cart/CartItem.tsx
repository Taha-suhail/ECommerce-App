import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import AppText from "../texts/AppText";
import { AppColors } from "../../styles/colors";
import { AppFont } from "../../styles/fonts";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

interface CartItemProps {
  title: string;
  price: string | number;
  imageUrl: string;
  qty: number;
  onDeletePress: () => void;
  onIncreasePress: () => void;
  onDecreasePress: () => void;
}
const CartItem: FC<CartItemProps> = ({
  title,
  price,
  imageUrl,
  qty,
  onDeletePress,
  onIncreasePress,
  onDecreasePress,
}) => {
  return (
    <View style={styles.container}>
      {/* image container */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
      </View>
      {/* detail container */}
      <View style={styles.detailsContainer}>
        <AppText style={styles.textTitle}>{title}</AppText>
        <AppText style={styles.textPrice}>$ {price}</AppText>
        <View style={styles.qtyContainer}>
          <Pressable onPress={onIncreasePress} style={styles.iconButton}>
            <FontAwesome name="plus" size={s(10)} color={AppColors.primary} />
          </Pressable>
          <AppText style={styles.txtQty}>{qty}</AppText>
          <Pressable onPress={onDecreasePress} style={styles.iconButton}>
            <FontAwesome name="minus" size={s(10)} color={AppColors.primary} />
          </Pressable>
        </View>
      </View>
      {/* delete button container */}
      <View style={styles.deleteContainer}>
        <Pressable onPress={onDeletePress} style={styles.deleteButton}>
          <AntDesign name="delete" size={s(14)} color={AppColors.redColor} />
          <AppText style={styles.deleteText}>Delete</AppText>
        </Pressable>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
    paddingBottom: vs(4),
    borderColor: AppColors.blueGray,
  },
  imageContainer: {
    flex: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsContainer: {
    flex: 3.5,
  },
  deleteContainer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingEnd: s(12),
  },
  image: {
    height: s(80),
    width: s(80),
    borderRadius: s(5),
  },
  textTitle: {
    fontSize: s(14),
    color: AppColors.primary,
    fontFamily: AppFont.Medium,
    marginTop: vs(5),
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primary,
    fontFamily: AppFont.Bold,
    marginVertical: vs(5),
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteText: {
    marginLeft: 7,
    fontFamily: AppFont.Medium,
    fontSize: s(12),
    marginTop: 3,
    color: AppColors.medGray,
  },
  iconButton: {
    height: s(20),
    width: s(20),
    backgroundColor: AppColors.lightGray,
    borderRadius: s(10),
    padding: s(5),
    justifyContent: "center",
    alignItems: "center",
  },
  qtyContainer: {
    flexDirection: "row",
    borderWidth: s(1),
    width: s(80),
    borderRadius: s(30),
    borderColor: AppColors.blueGray,
    paddingVertical: vs(5),
    paddingHorizontal: s(5),
    alignItems: "center",
    justifyContent: "center",
  },
  txtQty: {
    flex: 1,
    textAlign: "center",
    fontFamily: AppFont.Medium,
  },
});
