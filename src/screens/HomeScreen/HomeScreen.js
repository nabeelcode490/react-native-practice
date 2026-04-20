import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProductCard from '../../components/ProductCard';
import ScreenHeader from '../../components/ScreenHeader';
import styles from './styles';
import Colors from '../../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

export default function HomeScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]= useState(null);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const Limit = 10;

  useEffect(()=>{
    fetchProducts(0);
  }, []);


  const fetchProducts = async (currentSkip)=>{
    try{
      if(currentSkip===0)setIsLoading(true);
      else setIsFetchingMore(true);

      const response = await fetch(`https://dummyjson.com/products?limit=${Limit}&skip=${currentSkip}`);
      const json_response = await response.json();
      setProducts(prev=>[...prev, ...json_response.products])
      setSkip(prev=>prev+Limit)
      if(currentSkip + Limit >= json_response.total) setHasMore(false)
    }catch (err){
      console.error(err);
      setError('Fetch request failed');
    }finally{
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  };




  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('authToken');
          navigation.replace('Login');
        },
      },
    ]);
  };

  const handleProductPress = item => {
    navigation.navigate('Details', {
      productId: item.id,
      productName: item.title,
      productPrice: item.price,
      productDescription: item.description,
    });
  };

  const onRefresh = (async()=>{
    setIsLoading(true);
    setProducts([]);
    setSkip(0);
    setHasMore(true);

    try{
      await fetchProducts(0);
    }catch(err){
      console.error("Failed to refresh", err);
    }finally{
      setIsLoading(false);
    }

  })


  if (isLoading) {
    return (
      <SafeAreaView>
        <View style={{flex:1, alignItems:'center', justifyContent: 'center'}}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ marginTop: 10 }}>Loading live products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={styles.container}>
        <ScreenHeader title="Products" onPress={handleLogout} />
      

        <FlatList
          data={products}
          keyExtractor={item => item.id.toString()}
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh}/>}
          onEndReached={() => { if(hasMore && !isFetchingMore) fetchProducts(skip) }}
          onEndReachedThreshold={0.5}
          renderItem={({ item }) => (
          
            <ProductCard
              productName={item.title}
              productPrice={item.price}
              onPress={() => {
                handleProductPress(item);
              }}
            />
          )}
          contentContainerStyle={styles.list}
          ListFooterComponent={()=> isFetchingMore? <ActivityIndicator size="small" color={Colors.primary} />:null}
        />
      </View>
    </SafeAreaView>
  );
}

