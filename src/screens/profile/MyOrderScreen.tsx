import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState, useEffect } from "react";
import MyOrderitem from "../../components/MyOrders/MyOrderitem";
import AppSafeView from "../../components/views/AppSafeView";
import { AppColors } from "../../styles/colors";
import { fetchUserOrders } from "../../config/DataServies";
import { properDataFormat } from "../../helpers/DateTimeHelper";

const MyOrderScreen = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const fetchOrders = async () => {
    // setIsLoading(true);
    const response = await fetchUserOrders();
    setOrders(response);
    setIsLoading(false);
  };
  useEffect(() => {
    fetchOrders();
  }, []);
  // console.log(orders);
  return (
    <View style={{ flex: 1 }}>
      {isLoading ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: AppColors.white,
          }}
        >
          <ActivityIndicator size={"large"} />
        </View>
      ) : Array.isArray(orders) && orders.length > 0 ? (
        <View style={{ backgroundColor: AppColors.white, flex: 1 }}>
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <MyOrderitem
                totalPrice={item.totalPrice}
                totalAmount={item.totalProductSum}
                date={properDataFormat(item.createdAt)}
              />
            )}
          />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: AppColors.white,
          }}
        >
          <Text style={{ fontSize: 16, color: "gray" }}>
            You currently have no orders.
          </Text>
        </View>
      )}
    </View>
  );
};

export default MyOrderScreen;

const styles = StyleSheet.create({});
