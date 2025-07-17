import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";
interface RadioWithTitleProps {
  selected: boolean;
  title: string;
  onPress: () => void;
}
const RadioWithTitle: FC<RadioWithTitleProps> = ({
  selected,
  title,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.circle}>
        {selected && <View style={styles.innerCircle} />}
      </View>
      <AppText style={styles.title}>{title}</AppText>
    </TouchableOpacity>
  );
};

export default RadioWithTitle;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: vs(5),
    alignItems: "center",
  },
  circle: {
    height: s(20),
    width: s(20),
    borderWidth: 2,
    borderColor: AppColors.black,
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    height: s(10),
    width: s(10),
    backgroundColor: AppColors.black,
    borderRadius: s(5),
  },
  title: {
    fontSize: s(16),
    marginStart: s(16),
  },
});
