import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSafeView from "../../components/views/AppSafeView";
import HomeHeader from "../../components/headers/HomeHeader";
import EmptyCart from "./EmptyCart";
import CartItem from "../../components/cart/CartItem";
import TotalViews from "../../components/cart/TotalViews";
import { products } from "../../data/products";
import { SharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppButton from "../../components/buttons/AppButton";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import {
  addToCartItem,
  removeItemFromCart,
  removeProductFromCart,
} from "../../store/reducers/CartSlice";
import { shippingFee, taxes } from "../../constants/constants";

const CartScreen = () => {
  const navigation = useNavigation();
  const { items } = useSelector((state: RootState) => state.CartSlice);
  const dispatch = useDispatch();
  const totalProductSum = items.reduce((acc, curr) => curr.sum + acc, 0);
  const orderTotal = totalProductSum + taxes + shippingFee;
  console.log("total sum is ", totalProductSum);
  console.log(items);
  return (
    <AppSafeView>
      <HomeHeader needSearch={false} />
      {/* <EmptyCart /> */}

      {items.length > 0 ? (
        <View style={{ paddingHorizontal: SharedPaddingHorizontal, flex: 1 }}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <CartItem
                  {...item}
                  imageUrl={item.imageURL}
                  price={item.sum}
                  onDecreasePress={() => dispatch(removeItemFromCart(item))}
                  onIncreasePress={() => dispatch(addToCartItem(item))}
                  onDeletePress={() => dispatch(removeProductFromCart(item))}
                />
              );
            }}
            showsVerticalScrollIndicator={false}
          />
          <TotalViews itemsPrice={totalProductSum} orderTotal={orderTotal} />
          <AppButton
            title="Continue"
            onPress={() => navigation.navigate("CheckoutScreen")}
          />
        </View>
      ) : (
        <EmptyCart />
      )}
    </AppSafeView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({});
