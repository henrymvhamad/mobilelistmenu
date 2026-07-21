import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Pokemon() {
    const [loading, setLoading] = useState<boolean>(false);
    const [items, setItems] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);

    async function loadPokemon() {
        try {
            setError(null);
            setLoading(true);
            const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
            if (!res.ok) throw new Error("failed to fetch Pokemon");
            const json = await res.json();
            const result = json.results;

            const mapped = result.map((r: any) =>{
                const id = r.url.match(/\/pokemon\/(\d+)\/?$/)[1];
                return {
                    id,
                    name: r.name,
                    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
                }

            })
            setItems(mapped);

        } catch (error: any) {
            setError(error?.message);
        } finally {
            setLoading(false);

        }
    }

    useEffect(() => {
        loadPokemon();
    }, []);


    function renderItem({ item }: any) {
        return (
            <TouchableOpacity className="flex-1 m-2 bg-gray-100 rounded-xl items-center p-3 min-w-[140px]">
                <Image source={{ uri : item.image }} className="w-24 h-24 mb-2"/>

                <Text className="capitalize font-semibold">#{item.id} {item.name}</Text>

            </TouchableOpacity>
        )

    }


    return (
        <SafeAreaView className="flex-1 p-4 bg-white">
            <Text className="text-xl font-bold mb-2">PokeApin - Pokemon</Text>

            {loading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" />

                </View>

            ): error ? (
                <View className="flex-1 items-center justify-center">
                    <Text className="text-red-500">{error}</Text>
                </View>

            ) : (
                <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={{ paddingBottom: 24 }}
                ListEmptyComponent={(<Text className="text-center mt-10">No 
                Pokemon</Text>)}
                />
            )}

        </SafeAreaView>
    )
}