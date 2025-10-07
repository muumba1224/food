import React, { useState } from 'react';
import { StyleSheet, ScrollView, Alert, TextInput, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: string;
}

// Data
const menuItems: MenuItem[] = [
  {
    name: "Margherita Pizza",
    description: "Classic pizza with fresh tomatoes, mozzarella, and basil",
    price: 12.99,
    category: "mains"
  },
  {
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with Caesar dressing and croutons",
    price: 8.49,
    category: "appetizers"
  },
  {
    name: "Spaghetti Carbonara",
    description: "Pasta with creamy sauce, pancetta, and parmesan cheese",
    price: 14.99,
    category: "mains"
  },
  {
    name: "Grilled Chicken Sandwich",
    description: "Juicy grilled chicken breast with lettuce, tomato, and mayo",
    price: 10.99,
    category: "mains"
  },
  {
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a gooey molten center",
    price: 7.49,
    category: "desserts"
  },
  {
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter and herbs",
    price: 5.99,
    category: "appetizers"
  },
  {
    name: "Fresh Lemonade",
    description: "Homemade lemonade with fresh mint",
    price: 4.99,
    category: "drinks"
  },
  {
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee and mascarpone",
    price: 8.99,
    category: "desserts"
  },
  {
    name: "Iced Coffee",
    description: "Cold brew coffee with cream and vanilla",
    price: 5.49,
    category: "drinks"
  }
];

export default function HomeScreen() {
  const [cart, setCart] = useState<(MenuItem & { quantity: number })[]>([]);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.name === item.name
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Your cart is empty!');
      return;
    }
    Alert.alert(`Thank you for your order! Total: $${total.toFixed(2)}\nYour food will be ready soon!`);
    setCart([]);
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">🍽️ Delicious Food Menu</ThemedText>
        <ThemedText>Browse our selection of tasty dishes</ThemedText>
      </ThemedView>

      <TextInput
        style={styles.searchInput}
        placeholder="Search for dishes..."
        value={searchTerm}
        onChangeText={setSearchTerm}
      />

      <ThemedView style={styles.categories}>
        {['all', 'appetizers', 'mains', 'desserts', 'drinks'].map(cat => (
          <Pressable
            key={cat}
            style={[styles.categoryBtn, currentCategory === cat && styles.activeCategory]}
            onPress={() => setCurrentCategory(cat)}
          >
            <ThemedText style={currentCategory === cat ? styles.activeText : styles.categoryText}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </ThemedText>
          </Pressable>
        ))}
      </ThemedView>

      <ThemedView style={styles.menuGrid}>
        {filteredItems.length === 0 ? (
          <ThemedText style={styles.noItems}>No items found matching your criteria</ThemedText>
        ) : (
          filteredItems.map((item, index) => (
            <ThemedView key={index} style={styles.menuItem}>
              <ThemedText type="subtitle" style={styles.itemName}>{item.name}</ThemedText>
              <ThemedText style={styles.itemDesc}>{item.description}</ThemedText>
              <ThemedText style={styles.itemPrice}>${item.price.toFixed(2)}</ThemedText>
              <Pressable style={styles.addBtn} onPress={() => addToCart(item)}>
                <ThemedText style={styles.addBtnText}>Add to Cart</ThemedText>
              </Pressable>
            </ThemedView>
          ))
        )}
      </ThemedView>

      <ThemedView style={styles.cartSection}>
        <ThemedText type="subtitle">🛒 Your Order</ThemedText>
        <ThemedView style={styles.cartItems}>
          {cart.length === 0 ? (
            <ThemedText>Your cart is empty</ThemedText>
          ) : (
            cart.map((item, index) => (
              <ThemedView key={index} style={styles.cartItem}>
                <ThemedView style={styles.itemInfo}>
                  <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
                  <ThemedText>${item.price.toFixed(2)} × {item.quantity}</ThemedText>
                </ThemedView>
                <ThemedView style={styles.itemPriceDiv}>
                  <ThemedText>${(item.price * item.quantity).toFixed(2)}</ThemedText>
                  <Pressable style={styles.removeBtn} onPress={() => removeFromCart(index)}>
                    <ThemedText style={styles.removeBtnText}>×</ThemedText>
                  </Pressable>
                </ThemedView>
              </ThemedView>
            ))
          )}
        </ThemedView>
        <ThemedText style={styles.cartTotal}>Total: ${total.toFixed(2)}</ThemedText>
        <Pressable style={styles.checkoutBtn} onPress={handleCheckout}>
          <ThemedText style={styles.checkoutBtnText}>Checkout</ThemedText>
        </Pressable>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  categoryBtn: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#ddd',
  },
  activeCategory: {
    backgroundColor: '#007bff',
  },
  categoryText: {
    color: '#000',
  },
  activeText: {
    color: '#fff',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItem: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 5,
    borderRadius: 5,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  itemName: {
    marginBottom: 5,
  },
  itemDesc: {
    marginBottom: 10,
    fontSize: 14,
    color: '#666',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  addBtn: {
    backgroundColor: '#ff6b6b',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  noItems: {
    textAlign: 'center',
    color: '#666',
    width: '100%',
  },
  cartSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  cartItems: {
    marginBottom: 20,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemInfo: {
    flex: 1,
  },
  itemPriceDiv: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeBtn: {
    backgroundColor: '#ff4757',
    padding: 5,
    borderRadius: 3,
    marginLeft: 10,
  },
  removeBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cartTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  checkoutBtn: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  checkoutBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
