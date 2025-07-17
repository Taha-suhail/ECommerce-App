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
const dummyData = [
  {
    id: 1,
    date: "2024-01-01",
    totalAmount: 120.5,
    totalPrice: "$150",
  },
  {
    id: 2,
    date: "2024-01-05",
    totalAmount: 80.0,
    totalPrice: "$100",
  },
  {
    id: 3,
    date: "2024-01-10",
    totalAmount: 200.75,
    totalPrice: "$250",
  },
  {
    id: 4,
    date: "2024-01-15",
    totalAmount: 60.0,
    totalPrice: "$75",
  },
  {
    id: 5,
    date: "2024-01-20",
    totalAmount: 150.2,
    totalPrice: "$180",
  },
  {
    id: 6,
    date: "2024-01-25",
    totalAmount: 95.5,
    totalPrice: "$120",
  },
];

const MyOrderScreen = () => {
  const [orders, setOrders] = useState([]);
  const fetchOrders = async () => {
    const response = await fetchUserOrders();
    setOrders(response);
  };
  useEffect(() => {
    fetchOrders();
  }, []);
  // console.log(orders);
  return (
    <View style={{ flex: 1 }}>
      {Array.isArray(orders) && orders.length > 0 ? (
        <View
          style={{
            backgroundColor: AppColors.white,
            flex: 1,
          }}
        >
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <MyOrderitem
                  totalPrice={item.totalPrice}
                  totalAmount={item.totalProductSum}
                  date={properDataFormat(item.createdAt)}
                />
              );
            }}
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
          <ActivityIndicator
            size={"large"}
            style={{ alignItems: "center", justifyContent: "center" }}
          />
        </View>
      )}
    </View>
  );
};

export default MyOrderScreen;

const styles = StyleSheet.create({});
