import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import AppSafeView from "../../components/views/AppSafeView";
import HomeHeader from "../../components/headers/HomeHeader";
import { AppFont } from "../../styles/fonts";
import ProductCard from "../../components/cards/ProductCard";
import { s, vs } from "react-native-size-matters";
import { useDispatch, useSelector } from "react-redux";
import { addToCartItem } from "../../store/reducers/CartSlice";
import { getProductData } from "../../config/DataServies";
import { RootState } from "../../store/store";
import { AppColors } from "../../styles/colors";
import Entypo from "@expo/vector-icons/Entypo";
const HomeScreen = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [searchBar, setSearchBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const fetchDataProducts = async () => {
    const data = await getProductData();
    setProducts(data);
  };

  useEffect(() => {
    fetchDataProducts();
  }, []);
  const toggleSearchBar = () => {
    setSearchBar(!searchBar);
    setSearchQuery("");
  };

  const filterProducts = products.filter((product) => {
    return product.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <AppSafeView>
      {searchBar ? (
        <View style={styles.searchBar}>
          <TextInput
            placeholder="Search for Products"
            placeholderTextColor="white"
            style={{ color: "white", flex: 1, fontSize: s(16) }}
            onChangeText={(text) => setSearchQuery(text)}
          />
          <TouchableOpacity onPress={toggleSearchBar}>
            <Entypo name="cross" size={24} color="white" />
          </TouchableOpacity>
        </View>
      ) : (
        <HomeHeader onPress={toggleSearchBar} />
      )}

      {products.length > 0 ? (
        <FlatList
          numColumns={2}
          data={filterProducts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              imageUrl={item.imageURL}
              title={item.title}
              price={item.price}
              addToCardOnPress={() => dispatch(addToCartItem(item))}
            />
          )}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: vs(10),
          }}
          contentContainerStyle={{
            padding: s(10),
          }}
        />
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size={"large"} />
        </View>
      )}
    </AppSafeView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  searchBar: {
    backgroundColor: AppColors.primary,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: s(16),
    height: vs(50),
    color: "white",
  },
});
