// import { useEffect, useState } from "react";
// import { FlatList, Image, View } from "react-native";
// import { Card, Text } from "react-native-paper";
// import { SafeAreaView } from "react-native-safe-area-context";
// import foodJson from "../data.json";

// export default function Home() {
//     const [foodData, setFoodData] = useState<any>([])
//     useEffect(() => {
//         try {
//             setFoodData(foodJson.foods)
//         } catch (error) {
//             console.error("error fetching food data:", error)
//         }
//     }, [])


//     const renderFood = ({ item }: { item: any }) => (

//          <View style={{ flex: 1, margin: 8 }}>
//                 <Card style={{
//                     height: "auto",
//                     backgroundColor: '#fff'
//                 }}>
//                     <View style={{ margin: 8 }}>
//                         <Image
//                             source={{ 
//                                 uri: item.image
//                             }}
//                             style={{
//                                 width: '100%',
//                                 height: 500, 
//                                 resizeMode: 'cover',
//                                 borderRadius: 8,
//                             }}  
//                         />
//                     </View>
//                     <Card.Content style={{ paddingTop: 8 }}>
//                         <Text
//                             variant="titleMedium"
//                             style={{
//                                 fontWeight: 'bold',
//                                 textAlign: 'center', 
//                                 marginBottom: 4,
//                             }}
//                         >
//                             kerak telor
//                         </Text>
//                         <Text
//                             variant="bodySmall"
//                             style={{
//                                 textAlign: 'center',
//                                 color: '#666',
//                             }}
//                         >
//                             {item.description}
//                         </Text>
//                     </Card.Content>
//                 </Card>
//             </View>

//     )


//     return (
//         <SafeAreaView style={{ flex: 1 }}>
//             <Text variant="headlineMedium" style={{ 
//                 textAlign: "center", 
//                 color:"#000",
//                 marginBottom: 16, 
//                 fontWeight: "bold"
//             }}> 
//                 Makanan Khas Indonesia
//             </Text>
            
//             <FlatList 
//                 data={foodData}
//                 renderItem={renderFood}
//                 numColumns={2}
//                 keyExtractor={(item) => item.id}
//                 contentContainerStyle={{ paddingBottom: 10}}       
//             />

           
//         </SafeAreaView>
//     );
// }