import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Animated } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart, isDarkMode } = useContext(AppContext);

  // Styling dinamis
  const bgColor = isDarkMode ? '#121212' : '#cfcfcf';
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  // --- KOMPONEN GESER KANAN (HAPUS) ---
  const renderRightActions = (id) => {
    return (
      <TouchableOpacity 
        style={styles.deleteAction} 
        onPress={() => removeFromWishlist(id)}
      >
        <Ionicons name="trash-outline" size={30} color="#fff" />
      </TouchableOpacity>
    );
  };

  // --- KOMPONEN GESER KIRI (ADD TO CART) ---
  const renderLeftActions = (item) => {
    return (
      <TouchableOpacity 
        style={styles.cartAction} 
        onPress={() => {
          addToCart(item);
          removeFromWishlist(item.id); // "Move" berarti dipindah, jadi dihapus dari wishlist
        }}
      >
        <Ionicons name="cart" size={30} color="#fff" />
      </TouchableOpacity>
    );
  };

  // --- RENDER TIAP ITEM ---
  const renderItem = ({ item }) => (
    <Swipeable
      renderRightActions={() => renderRightActions(item.id)}
      renderLeftActions={() => renderLeftActions(item)}
    >
      <View style={[styles.wishlistItem, { backgroundColor: cardColor }]}>
        <View style={styles.imagePlaceholder}>
          <Ionicons name="cube-outline" size={30} color="#888" />
        </View>
        <View style={styles.itemDetails}>
          <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.itemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
        </View>
      </View>
    </Swipeable>
  );

  // --- JIKA WISHLIST KOSONG ---
  if (wishlist.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="heart-dislike-outline" size={80} color="#888" />
        <Text style={[styles.emptyText, { color: textColor }]}>Wishlist kamu masih kosong</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.infoText, { color: isDarkMode ? '#aaa' : '#555' }]}>
        💡 Geser ke Kiri untuk Add to Cart | Geser ke Kanan untuk Hapus
      </Text>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: 'bold',
  },
  infoText: {
    textAlign: 'center',
    fontSize: 12,
    marginVertical: 10,
  },
  wishlistItem: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 2, // Jarak tipis antar item (border visual)
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(150,150,150,0.2)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 14,
    color: '#02cc70',
    fontWeight: 'bold',
    marginTop: 4,
  },
  deleteAction: {
    backgroundColor: '#ff3b30', // Merah untuk Delete
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginBottom: 2,
  },
  cartAction: {
    backgroundColor: '#02f202', // Hijau terang untuk Add to Cart
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginBottom: 2,
  },
});