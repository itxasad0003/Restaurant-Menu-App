import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "./firebase/config";


export default function App() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

 useEffect(() => {
  const fetchFoods = async () => {
    try {
      const snapshot = await getDocs(collection(db, "foods"));
      console.log("Docs found:", snapshot.size);

      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("Data:", data);
      setFoods(data);
    } catch (error) {
      console.log("Firestore error:", error);
    }
  };

  fetchFoods();
}, []);


  const filteredFoods = foods.filter(item =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
  <View style={{ flex: 1, overflow: "auto" }}>

      <Text style={styles.title}>🍽 Restaurant Menu</Text>

      <TextInput
        placeholder="Search food..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <Text>Items loaded: {filteredFoods.length}</Text>

      <FlatList
  data={filteredFoods}
  keyExtractor={(item, index) => item.id ?? index.toString()}
  style={{ flex: 1 }}
  contentContainerStyle={{ paddingBottom: 40 }}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  )}
/>

      </View>
</SafeAreaView>

  );
}

const styles = StyleSheet.create({
    safe: {
  flex: 1,
  backgroundColor: "#f5f5f5",
},
  container: {
    flex: 1,              // 🔴 VERY IMPORTANT (fixes blank screen)
    padding: 16,
    marginTop: 40,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
  },
  image: {
  width: "100%",
  height: 180,
  borderRadius: 10,
  marginBottom: 8,
  backgroundColor: "#eee",
},

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  category: { color: "#666" },
price: { fontWeight: "bold", marginTop: 4 },
desc: { marginTop: 4 },

});
