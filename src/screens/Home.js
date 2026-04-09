import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

// Mengambil lebar layar untuk menghitung ukuran grid agar responsif
const { width } = Dimensions.get('window');

export default function Home() {
  // Mengambil data dan fungsi dari "otak" aplikasi kita
  const { products, addToCart, addToWishlist, isDarkMode } = useContext(AppContext);

  // Styling dinamis untuk Dark Mode / Light Mode
  const bgColor = isDarkMode ? '#121212' : '#f5f5f5';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#333333';
  const subTextColor = isDarkMode ? '#aaaaaa' : '#666666';

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      
      {/* --- SECTION 1: HIGHLIGHTS (SWIPER) --- */}
      <View style={styles.sliderContainer}>
        <Swiper 
          autoplay 
          showsPagination={true} 
          dotColor="#ccc" 
          activeDotColor="#02cc70" // Warna hijau khas toko online
        >
          {/* Kita ambil 5 produk pertama untuk slider */}
          {products.slice(0, 5).map((item) => (
            <View key={`slider-${item.id}`} style={[styles.slide, { backgroundColor: cardColor }]}>
              {/* Ini placeholder untuk gambar, karena kita belum pakai gambar asli */}
              <View style={styles.imagePlaceholder}>
                <Ionicons name="cube-outline" size={60} color={subTextColor} />
              </View>
              <Text style={[styles.sliderText, { color: textColor }]}>{item.name}</Text>
              <Text style={styles.sliderPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
            </View>
          ))}
        </Swiper>
      </View>

      {/* --- SECTION 2: PRODUCT LIST (GRID) --- */}
      <Text style={[styles.sectionTitle, { color: textColor }]}>Rekomendasi Produk</Text>
      
      <View style={styles.gridContainer}>
        {products.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: cardColor }]}>
            <View style={styles.imagePlaceholderSmall}>
              <Ionicons name="cube-outline" size={40} color={subTextColor} />
            </View>
            
            <Text style={[styles.productName, { color: textColor }]} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.productPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
            
            {/* Tombol Interaksi (Wishlist & Add to Cart) */}
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => addToWishlist(item)}>
                <Ionicons name="star" size={24} color="#f39c12" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.addButton} onPress={() => addToCart(item)}>
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  sliderContainer: { 
    height: 220, 
    marginTop: 15 
  },
  slide: { 
    flex: 1, 
    marginHorizontal: 20, 
    marginBottom: 30, // Memberi ruang untuk titik pagination Swiper
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 5, 
    shadowOffset: { width: 0, height: 2 } 
  },
  imagePlaceholder: { 
    width: 100, 
    height: 100, 
    backgroundColor: 'rgba(150,150,150,0.2)', 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 10 
  },
  sliderText: { 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  sliderPrice: { 
    fontSize: 16, 
    color: '#02cc70', 
    fontWeight: 'bold',
    marginTop: 5 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginHorizontal: 20, 
    marginTop: 10,
    marginBottom: 15 
  },
  gridContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  card: { 
    width: (width / 2) - 28, // Dibagi 2 dikurangi padding margin
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 15, 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    shadowOffset: { width: 0, height: 2 } 
  },
  imagePlaceholderSmall: { 
    width: '100%', 
    height: 90, 
    backgroundColor: 'rgba(150,150,150,0.2)', 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 10 
  },
  productName: { 
    fontSize: 14, 
    fontWeight: 'bold' 
  },
  productPrice: { 
    fontSize: 14, 
    color: '#02cc70', 
    fontWeight: 'bold',
    marginVertical: 5 
  },
  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 10 
  },
  addButton: { 
    backgroundColor: '#02cc70', 
    borderRadius: 8, 
    width: 32, 
    height: 32, 
    justifyContent: 'center', 
    alignItems: 'center' 
  }
});