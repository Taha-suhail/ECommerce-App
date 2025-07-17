import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import AppText from "../texts/AppText";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import { shippingFee, taxes } from "../../constants/constants";
interface ITotalViewsProps {
  itemsPrice: number;
  orderTotal: number;
}
const TotalViews: FC<ITotalViewsProps> = ({ itemsPrice, orderTotal }) => {
  return (
    <View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Items Price:</AppText>
        <AppText style={styles.priceText}>$ {itemsPrice}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Taxes:</AppText>
        <AppText style={styles.priceText}>$ {taxes}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Shipping Fee:</AppText>
        <AppText style={styles.priceText}>$ {shippingFee}</AppText>
      </View>
      <View style={styles.seperator} />
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Orders Total:</AppText>
        <AppText style={styles.priceText}>$ {orderTotal}</AppText>
      </View>
    </View>
  );
};

export default TotalViews;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: vs(10),
  },
  textTitle: {
    fontSize: s(16),
    flex: 1,
  },
  priceText: {
    fontSize: s(16),
    color: AppColors.primary,
  },
  seperator: {
    backgroundColor: AppColors.blueGray,
    height: 1,
    marginVertical: vs(5),
  },
});
