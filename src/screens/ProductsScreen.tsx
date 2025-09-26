import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  Button,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect } from 'react';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { fetchProducts } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';

type ProductsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Products'
>;

type Props = { navigation: ProductsScreenNavigationProp };

const ProductsScreen = ({ navigation }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  if (loading)
    return (
      <ActivityIndicator
        size="large"
        color="#0000ff"
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      />
    );

  const renderItem = ({
    item,
  }: {
    item: { id: number; title: string; price: number; image?: string };
  }) => {
    return (
      <View style={styles.card}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
          }}
        >
          <Image
            source={{
              uri: item?.image
                ? `${item?.image}`
                : `${'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/j/n/1/-original-imah9gtmya9qhqse.jpeg?q=60'}`,
            }}
            style={styles.cardImage}
          />
          <View style={styles.innerCotainer}>
            <Text style={styles.title}>{item?.title}</Text>
            <Text style={styles.price}>₹ {item?.price}</Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() =>
              dispatch(
                addToCart({
                  id: item.id,
                  title: item.title,
                  price: item.price,
                  image: item.image,
                }),
              )
            }
            style={[styles.button, { flexDirection: 'row' }]}
          >
            <Image
              source={require('../assets/cart_icon.png')}
              resizeMode="contain"
              style={styles.cartIcon}
            />
            <Text style={styles.whiteText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={styles.button}
          >
            <Text style={styles.whiteText}>Go to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  //UI
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Cart')}
        style={styles.cartHeaderIcon}
      >
        <Image
          source={require('../assets/cart_icon.png')}
          resizeMode="contain"
          style={{ width: 25, height: 25, marginRight: 4 }}
        />
        <Text style={styles.headerText}>Cart</Text>
      </TouchableOpacity>

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  card: {
    padding: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    elevation: 3,
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    backgroundColor: 'gray',
    marginRight: 20,
  },
  innerCotainer: {
    width: '70%',
  },
  title: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
    marginVertical: 5,
  },
  price: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
    marginVertical: 5,
  },
  buttonContainer: {
    marginTop: 15,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  cartHeaderIcon: {
    position: 'absolute',
    right: 10,
    top: -45,
    zIndex: 999,
    flexDirection: 'row',
  },
  cartIcon: {
    width: 25,
    height: 25,
    marginRight: 6,
    tintColor: '#fff',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'orange',
    padding: 10,
    borderRadius: 5,
    width: '46%',
  },
  whiteText: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default ProductsScreen;
