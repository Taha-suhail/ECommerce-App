import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import AppText from "../texts/AppText";
import { AppColors } from "../../styles/colors";
import { s, vs } from "react-native-size-matters";
import {
  commonStyles,
  SharedPaddingHorizontal,
} from "../../styles/sharedStyles";
interface OrderitemProps {
  totalPrice: string | number;
  totalAmount: number;
  date: string;
}
const MyOrderitem: FC<OrderitemProps> = ({ totalPrice, totalAmount, date }) => {
  return (
    <View
      style={{
        paddingHorizontal: SharedPaddingHorizontal,
        marginBottom: vs(15),
      }}
    >
      <View style={styles.container}>
        <View style={styles.titleText}>
          <AppText>ORDER DETAILS:</AppText>
        </View>
        <View style={styles.seperator} />
        <View style={styles.priceContainer}>
          <AppText>Total Price: {totalPrice}</AppText>
          <AppText style={{ color: AppColors.secondaryColor }}>
            {totalAmount} $
          </AppText>
        </View>
        <View style={styles.dateContainer}>
          <AppText>Date: {date}</AppText>
          {/* <AppText style={{ color: AppColors.secondaryColor }}>{date}</AppText> */}
        </View>
      </View>
    </View>
  );
};

export default MyOrderitem;

const styles = StyleSheet.create({
  container: {
    padding: s(8),
    ...commonStyles.shadow,
    borderRadius: s(8),
    backgroundColor: AppColors.white,
    paddingTop: vs(10),
    paddingBottom: vs(15),
  },
  seperator: {
    height: 1,
    borderWidth: 0.5,
    borderColor: AppColors.primary,
    marginBottom: s(5),
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    marginBottom: s(5),
  },
});
