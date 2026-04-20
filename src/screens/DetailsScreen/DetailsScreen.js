import React from 'react';
import {
  View,
  Alert,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import AppButton from '../../components/AppButton';
import styles from './styles';
import Color from '../../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailsScreen({ navigation, route }) {
  const { productName, productPrice, productDescription } = route.params;

  return (
    <SafeAreaView style={{flex:1}}>
      <ScrollView style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.productName}>{productName}</Text>
          <Text style={styles.productPrice}>${productPrice.toFixed(2)}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{productDescription}</Text>



          <AppButton
            title="Add to Cart"
            onPress={() => {
              Alert.alert(
                'Added to Cart',
                `${productName} has been added to your cart.`,
              );
            }}
            style={{ backgroundColor: '#3b5bdb', marginTop: 20 }}
            // textStyle={{ color: '#fff' }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}