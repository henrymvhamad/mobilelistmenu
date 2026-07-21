import React from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import { 
  Card, Chip, Divider, List, PaperProvider, Paragraph, Title
} from 'react-native-paper';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const KueLidahKucingDetailScreen = () => {
  const router = useRouter(); // 🟢 Pastikan router didefinisikan

  // Data Kue Lidah Kucing
  const kueData = {
    name: "Martabak Maniesz",
    origin: "Bangka Belitung",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800https://cdn.yummy.co.id/content-images/images/20230626/6045a72c2401dacaf41f58db0a63b0c9.png",
    recipe: [
      "250g Terigu",
      "45g Gula halus",
      "300ml Air",
      "1 Butir Telur",
      "1/2 Sendok teh Garam",
      "1/2 sdt Vanili bubuk",
      "1/2 sdt Baking Powder",
      "1/2 sdt Soda Kue"
    ],
    steps: [
      "Istirahatkan adonan selama 30-60 menit",
      "Panaskan teflon dengan api sedang cenderung kecil, olesi sedikit margarin",
      "Larutkan baking soda dengan sedikit air, masukkan ke adonan, aduk rata",
      "Tuang adonan ke teflon panas, putar teflon agar adonan membentuk kulit di pinggir",
      "Masak tanpa ditutup hingga muncul gelembung-gelembung di permukaan",
      "Setelah permukaan hampir kering, taburi dengan gula pasir secukupnya",
      "Tutup teflon, kecilkan api, masak hingga permukaan kering dan matang",
      "Angkat martabak dari teflon, olesi dengan margarin di seluruh permukaan",
      "Beri topping meses, keju, atau kacang, lalu siram dengan susu kental manis",
      "Potong martabak menjadi dua bagian, tumpuk, potong kecil-kecil, dan sajikan"
    ],
    nutrition: [
      "Kalori: 200 - 300 kkal per potong [1, 2]",
      "Lemak: 8g - 15g",
      "Karbohidrat: 25g - 35g",
      "Protein: 3g - 5g", 
      "Gula: 15g - 25g"
    ],
    funFacts: [
      "Asal Nama Arab: Kata martabak berasal dari bahasa Arab mutabbaq (مطبق), yang berarti 'terlipat'.",
      "Dua Nama Populer: Di Jawa Barat disebut 'Martabak Manis', sedangkan di Jawa Timur dan Bali lebih sering disebut 'Terang Bulan'",
      "Rahasia Sarang Lebah: Tekstur berlubang (bersarang) didapat dari reaksi baking soda dan baking powder saat adonan diistirahatkan dan dipanaskan.",
      "Variasi Topping: Dari kacang dan meses klasik hingga rasa modern seperti matcha dan red velvet.",
      "Martabak 'Bandung': Sering dikaitkan dengan Bandung karena popularitasnya yang tinggi di kota tersebut."
    ]
  };

  return (
    <PaperProvider>
      {/* Header dengan tombol panah kanan atas */}
      <View style={styles.header}>
        
        <Title style={styles.headerTitle}>Detail Makanan</Title>
        <TouchableOpacity
          onPress={() => router.push('/')}
        >
          <MaterialIcons name="arrow-back-ios" size={28} color="white" />
        </TouchableOpacity>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        {/* Gambar Makanan */}
        <Card style={styles.card}>
          <Card.Cover 
            source={{ uri: kueData.image }} 
            style={styles.image}
          />
        </Card>

        {/* Nama dan Asal Makanan */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>{kueData.name}</Title>
            <Paragraph style={styles.origin}>Asal: {kueData.origin}</Paragraph>
            
            {/* Chip Kesulitan */}
            <Chip 
              icon="check" 
              mode="outlined"
              style={[styles.chip, styles.easyChip]}
            >
              {kueData.difficulty}
            </Chip>
          </Card.Content>
        </Card>

        {/* Bahan-bahan */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>🛒 Bahan-bahan</Title>
            <Divider style={styles.divider} />
            {kueData.recipe.map((ingredient, index) => (
              <List.Item
                key={index}
                title={ingredient}
                titleNumberOfLines={2}
                left={props => <List.Icon {...props} icon="circle-small" />}
                style={styles.listItem}
              />
            ))}
          </Card.Content>
        </Card>

        {/* Langkah Pembuatan */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>👨‍🍳 Cara Membuat</Title>
            <Divider style={styles.divider} />
            {kueData.steps.map((step, index) => (
              <List.Item
                key={index}
                title={`${index + 1}. ${step}`}
                titleNumberOfLines={4}
                left={props => <List.Icon {...props} icon={`numeric-${index + 1}-circle`} />}
                style={styles.listItem}
              />
            ))}
          </Card.Content>
        </Card>

        {/* Informasi Nutrisi */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>📊 Informasi Nutrisi</Title>
            <Divider style={styles.divider} />
            {kueData.nutrition.map((nutrient, index) => (
              <List.Item
                key={index}
                title={nutrient}
                titleNumberOfLines={2}
                left={props => <List.Icon {...props} icon="nutrition" />}
                style={styles.listItem}
              />
            ))}
          </Card.Content>
        </Card>

        {/* Fun Facts */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>🎉 Fakta Menarik</Title>
            <Divider style={styles.divider} />
            {kueData.funFacts.map((fact, index) => (
              <List.Item
                key={index}
                title={fact}
                titleNumberOfLines={4}
                left={props => <List.Icon {...props} icon="lightbulb-on" />}
                style={styles.listItem}
              />
            ))}
          </Card.Content>
        </Card>
      </ScrollView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#9c1818ff',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    marginBottom: 8,
    elevation: 4,
  },
  image: {
    height: 250,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#8B4513',
  },
  origin: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  chip: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  easyChip: {
    backgroundColor: '#e8f5e8',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
    color: '#8B4513',
  },
  divider: {
    marginBottom: 16,
    backgroundColor: '#D2B48C',
  },
  listItem: {
    paddingLeft: 0,
    marginBottom: 8,
  },
});

export default KueLidahKucingDetailScreen;