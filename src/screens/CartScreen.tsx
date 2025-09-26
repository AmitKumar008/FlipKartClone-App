import { View, Text, StyleSheet, FlatList, Button, Image } from 'react-native';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';

import {
  clearCart,
  decreaseQty,
  increaseQty,
  removeFromCart,
} from '../redux/slices/cartSlice';

const CartScreen = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const renderItem = ({
    item,
  }: {
    item: { id: number; title: string; price: number; image?: string };
  }) => {
    return (
      <View style={styles.item}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>
            ₹ {item.price} x {item.quantity} = ₹{' '}
            {(item.price * item.quantity).toFixed(2)}{' '}
          </Text>
          <View style={styles.qtyContainer}>
            <Button title="-" onPress={() => dispatch(decreaseQty(item.id))} color={'orange'} />
            <Text style={styles.qty}>{item?.quantity}</Text>
            <Button title="+" onPress={() => dispatch(increaseQty(item.id))} color={'orange'} />
<View style={{width:60}}/>
            <Button
              title="Remove"
              onPress={() => {
                dispatch(removeFromCart(item.id));
              }}
              color={'orange'}
            />
          </View>
        </View>
      </View>
    );
  };

  //UI
  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
          />
          <Text style={styles.total}>Total: ₹ {total.toFixed(2)}</Text>
          <Button
            title="Clear Cart"
            onPress={() => dispatch(clearCart())}
            color={'orange'}
          />
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    paddingBottom: 30,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  qtyContainer: {
    flexDirection: 'row',

    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  qty: {
    fontSize: 16,
    marginHorizontal: 8,
    color:'#000'
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 12,
  },
  price: {
    fontSize: 14,
    color: 'green',
  },
  empty: {
    color: 'gray',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 300,
  },
});
export default CartScreen;
