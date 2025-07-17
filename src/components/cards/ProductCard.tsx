import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";
import { AppFont } from "../../styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles } from "../../styles/sharedStyles";
interface ProductCardprops {
  addToCardOnPress: () => void;
  title: string;
  price: number;
  imageUrl: string;
}
const ProductCard: FC<ProductCardprops> = ({
  addToCardOnPress,
  title,
  price,
  imageUrl,
}) => {
  return (
    <View style={styles.container}>
      {/* Add to card button */}
      <TouchableOpacity
        style={styles.addToCardButton}
        onPress={addToCardOnPress}
      >
        <Ionicons name="cart" size={s(15)} color={AppColors.white} />
      </TouchableOpacity>

      {/* image UI */}
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{
            uri: imageUrl,
          }}
        />
      </View>

      {/* details */}
      <View style={styles.detailContainer}>
        <AppText style={styles.titleText}>{title}</AppText>
        <AppText style={styles.priceText}>{price} $</AppText>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    // borderWidth: 1,
    width: s(160),
    height: vs(190),
    borderRadius: s(10),
    backgroundColor: AppColors.white,
    ...commonStyles.shadow,
  },
  imageContainer: {
    overflow: "hidden",
    width: "100%",
    height: vs(130),
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  detailContainer: {
    flex: 1,
    paddingTop: s(8),
    paddingBottom: vs(15),
    paddingHorizontal: s(10),
  },
  titleText: {
    fontSize: s(14),
    fontFamily: AppFont.Medium,
    color: AppColors.primary,
  },
  priceText: {
    fontSize: s(14),
    fontFamily: AppFont.Bold,
    color: AppColors.primary,
    marginTop: vs(7),
  },
  addToCardButton: {
    backgroundColor: AppColors.primary,
    height: s(28),
    width: s(28),
    zIndex: 1,
    position: "absolute",
    left: 5,
    top: 5,
    borderRadius: s(14),
    justifyContent: "center",
    alignItems: "center",
  },
});
