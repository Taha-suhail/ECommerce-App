import { collection, doc, getDocs } from "firebase/firestore";
import { auth, db } from "./firebase";

export const getProductData = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    const list = [];
    querySnapshot.forEach((doc) => {
      list.push(doc.data());
    });
    return list;
  } catch (error) {
    console.log(error);
  }
};

export const fetchUserOrders = async () => {
  try {
    const userIdFromFirebase = await auth.currentUser?.uid;
    const userOrderRef = collection(
      doc(db, "users", userIdFromFirebase),
      "orders"
    );
    const querySnapshot = await getDocs(userOrderRef);
    const orderList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return orderList;
  } catch (error) {
    console.error("Some Error occured ", error);
  }
};
