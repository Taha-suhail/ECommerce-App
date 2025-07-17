import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { IMAGES } from "../../constants/images-path";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import { FontAwesome, Ionicons } from "@expo/vector-icons";

interface Headerprops {
  needSearch: boolean;
  onPress?: () => void;
}
const HomeHeader: FC<Headerprops> = ({ needSearch = true, onPress }) => {
  return (
    <View style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.logo} />
      {needSearch && (
        <TouchableOpacity style={styles.icon} onPress={onPress}>
          <FontAwesome name="search" size={vs(25)} color={AppColors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: vs(10),
    flexDirection: "row",
  },
  logo: {
    height: vs(40),
    width: vs(40),
    tintColor: AppColors.white,
  },
  icon: {
    position: "absolute",
    right: s(10),
  },
});
