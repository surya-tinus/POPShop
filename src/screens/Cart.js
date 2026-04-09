import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function Cart() {
  const { cart, updateCartQuantity, checkout, isDarkMode } = useContext(AppContext);

  // ERROR HANDLING: Konfirmasi sebelum mengeksekusi checkout
  const handleCheckout = () => {
    if (Platform.OS === 'web') {
      // Pop-up khusus kalau ngetes di Web/Browser
      const isConfirmed = window.confirm("Apakah kamu yakin ingin menyelesaikan pesanan ini?");
      if (isConfirmed) {
        checkout();
      }
    } else {
      // Pop-up khusus kalau ngetes di HP (Expo Go)
      Alert.alert(
        "Konfirmasi Checkout",
        "Apakah kamu yakin ingin menyelesaikan pesanan ini?",
        [
          { text: "Batal", style: "cancel" },
          { text: "Ya, Beli", onPress: () => checkout() } 
        ]
      );
    }
  };

  // Styling dinamis
  const bgColor = isDarkMode ? '#121212' : '#cfcfcf'; // Sesuai desain PDF yang agak abu-abu
  const cardColor = isDarkMode ? '#1e1e1e' : '#ffffff';
  const textColor = isDarkMode ? '#ffffff' : '#000000';

  // Menghitung total harga keseluruhan
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Jika keranjang kosong
  if (cart.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: bgColor }]}>
        <Ionicons name="cart-outline" size={80} color="#888" />
        <Text style={[styles.emptyText, { color: textColor }]}>Keranjang masih kosong</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      
      {/* --- LIST PRODUK DI CART --- */}
      {cart.map((item) => (
        <View key={item.id} style={[styles.cartItem, { backgroundColor: cardColor }]}>
          <View style={styles.imagePlaceholder}>
            <Ionicons name="cube-outline" size={30} color="#888" />
          </View>
          
          <View style={styles.itemDetails}>
            <Text style={[styles.itemName, { color: textColor }]} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.itemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
          </View>

          {/* Kontrol Quantity */}
          <View style={[styles.quantityContainer, { backgroundColor: isDarkMode ? '#333' : '#f0f0f0' }]}>
            <TouchableOpacity onPress={() => updateCartQuantity(item.id, -1)} style={styles.qtyBtn}>
              <Text style={[styles.qtyText, { color: textColor }]}>-</Text>
            </TouchableOpacity>
            
            <Text style={[styles.qtyValue, { color: textColor }]}>{item.quantity}</Text>
            
            <TouchableOpacity onPress={() => updateCartQuantity(item.id, 1)} style={styles.qtyBtn}>
              <Text style={[styles.qtyText, { color: textColor }]}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* --- SUMMARY & CHECKOUT CARD --- */}
      <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
        {/* Rincian Produk */}
        {cart.map((item) => (
          <View key={`summary-${item.id}`} style={styles.summaryRow}>
            <Text style={[styles.summaryText, { color: textColor }]}>
              {item.name} ({item.quantity}x)
            </Text>
            <Text style={[styles.summaryText, { color: textColor }]}>
              : Rp {(item.price * item.quantity).toLocaleString('id-ID')}
            </Text>
          </View>
        ))}
        
        <View style={[styles.divider, { borderBottomColor: isDarkMode ? '#444' : '#ccc' }]} />
        
        {/* Total Keseluruhan */}
        <Text style={[styles.totalText, { color: textColor }]}>
          Total : Rp {totalPrice.toLocaleString('id-ID')}
        </Text>

        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutBtnText}>Checkout</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: 'bold'
  },
  cartItem: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 1,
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
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  qtyBtn: {
    paddingHorizontal: 10,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  summaryCard: {
    margin: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: 15,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  checkoutBtn: {
    backgroundColor: '#02f202', // Hijau terang sesuai desain PDF
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  checkoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});