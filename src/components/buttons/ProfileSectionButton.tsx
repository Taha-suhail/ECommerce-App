import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import AppText from "../texts/AppText";
import { s, vs } from "react-native-size-matters";
import { AppFont } from "../../styles/fonts";
import { AppColors } from "../../styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
interface ProfileSectionButtonProps {
  onPress: () => void;
  title: string;
}
const ProfileSectionButton: FC<ProfileSectionButtonProps> = ({
  onPress,
  title,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.textContainer}>
        <AppText style={styles.textTitle}>{title}</AppText>
      </View>
      <View>
        <MaterialIcons
          name="arrow-forward-ios"
          size={s(14)}
          color={AppColors.medGray}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ProfileSectionButton;

const styles = StyleSheet.create({
  container: {
    paddingBottom: vs(10),
    marginTop: vs(14),
    borderBottomColor: AppColors.lightGray,
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
  },
  textTitle: {
    fontSize: s(16),
    fontFamily: AppFont.Medium,
    color: AppColors.primary,
  },
  textContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginHorizontal: s(8),
  },
});
