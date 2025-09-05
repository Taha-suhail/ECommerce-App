import { collection, doc, getDocs, getDoc } from "firebase/firestore";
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

export const fetchUserData = async (userId) => {
  if (!userId) {
    return null;
  }
  try {
    const userDocRef = doc(db, "users", userId);
    const userSnap = await getDoc(userDocRef);
    if (userSnap.exists()) {
      const userData = userSnap.data();
      return userData;
    } else {
      console.log("error occured!!");
      return null;
    }
  } catch (error) {
    console.log("Some error occured while fetching users data");
  }
};
