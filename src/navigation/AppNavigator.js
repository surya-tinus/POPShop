import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

// Import Screens
import Home from '../screens/Home';
import Wishlist from '../screens/Wishlist';
import Cart from '../screens/Cart';
import History from '../screens/History';
import Profile from '../screens/Profile';
import HistoryDetail from '../screens/HistoryDetail';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// 1. Komponen Ikon Cart dengan Badge untuk Header
const CartIcon = ({ navigation }) => {
  const { cart, theme } = useContext(AppContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={{ marginRight: 15 }}>
      <Ionicons name="cart" size={28} color={theme.text} />
      {totalItems > 0 && (
        <View style={{
          position: 'absolute', right: -5, top: -5, 
          backgroundColor: theme.accent, // Gunakan warna Accent
          borderRadius: 10, width: 18, height: 18, 
          justifyContent: 'center', alignItems: 'center'
        }}>
          <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>{totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// 2. Custom Sidebar untuk menambahkan Toggle Dark Mode
const CustomDrawerContent = (props) => {
  const { isDarkMode, toggleTheme, theme } = useContext(AppContext);
  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: theme.background }}>
      <DrawerItemList {...props} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' }}>
        <Text style={{ color: theme.text, fontWeight: 'bold' }}>Dark Theme</Text>
        <Switch 
          value={isDarkMode} 
          onValueChange={toggleTheme} 
          trackColor={{ false: "#767577", true: theme.secondary }}
          thumbColor={isDarkMode ? "#fff" : "#f4f3f4"}
        />
      </View>
    </DrawerContentScrollView>
  );
};

// 3. Setup Drawer Navigator (Sidebar)
const DrawerNavigator = () => {
  const { theme } = useContext(AppContext); 
  
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ navigation }) => ({
        headerRight: () => <CartIcon navigation={navigation} />,
        headerTintColor: theme.text, 
        headerStyle: { backgroundColor: theme.background }, 
        drawerActiveTintColor: theme.secondary,
        drawerInactiveTintColor: theme.mutedText,
        drawerStyle: { backgroundColor: theme.background }
      })}
    >
      <Drawer.Screen name="Home" component={Home} options={{ title: 'U-Shop' }} />
      <Drawer.Screen name="Wishlist" component={Wishlist} />
      <Drawer.Screen name="History" component={History} />
      <Drawer.Screen name="Profile" component={Profile} />
    </Drawer.Navigator>
  );
};

// 4. Setup Main App Navigator
export default function AppNavigator() {
  const { isDarkMode, theme } = useContext(AppContext); 
  const appTheme = isDarkMode ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={appTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
        <Stack.Screen 
          name="Cart" 
          component={Cart} 
          options={{ 
            headerShown: true, 
            title: 'Cart',
            headerTintColor: theme.text,
            headerStyle: { backgroundColor: theme.background }
          }} 
        />
        <Stack.Screen 
          name="HistoryDetail" 
          component={HistoryDetail} 
          options={{ 
            headerShown: true, 
            title: 'Detail Transaksi',
            headerTintColor: theme.text,
            headerStyle: { backgroundColor: theme.background }
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}