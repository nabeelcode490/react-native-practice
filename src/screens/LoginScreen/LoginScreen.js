import React, { useState } from 'react';
import {
  View,
  Alert,
  Text,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreenText from '../../components/LoginScreenText';
import AppButton from '../../components/AppButton';
import TextInputFields from '../../components/TextInputFields';
import StorageKeys from '../../constants/StorageKeys';
import styles from './styles'

import { validateEmail, validatePassword } from '../../utils/validators';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isPasswordHidden, setIsPasswordHidden]= useState(true);

  const toggleShowPassword = ()=>{
      setIsPasswordHidden(!isPasswordHidden);
  }

  const handleEmailChange = value => {
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  const handlePasswordChange = value => {
    setPassword(value);
    setPasswordError(validatePassword(value));
  };

  const handleLogin = async () => {
    const currentEmailError = validateEmail(email);
    const currentPasswordError = validatePassword(password);

    setEmailError(currentEmailError);
    setPasswordError(currentPasswordError);

    if (currentEmailError || currentPasswordError) return;

    try {
      await AsyncStorage.setItem(StorageKeys.AUTH_TOKEN, 'dummy_token_12345');
      navigation.replace('Home');
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <SafeAreaView style={{flex:1 }}>
      <View style={styles.container}>
        <Text style={styles.subtitle}>Welcome back!</Text>

        {passwordError ? (
          <Text style={styles.errorText}>{passwordError}</Text>
        ) : null}

        <TextInputFields
          title="Email"
          value={email}
          placeholder="you@example.com"
          onChangeText={handleEmailChange}
          error={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* <LoginScreenText>Enter Password:</LoginScreenText> */}
        {/* passing props here for password input field */}
        <TextInputFields
          title="Password"
          value={password}
          placeholder="Min 6 characters"
          onChangeText={handlePasswordChange}
          error={passwordError}
          secureTextEntry={isPasswordHidden}
          onToggleIconPress={toggleShowPassword}
        />

        <AppButton
          title="Login"
          onPress={handleLogin}
          style={{ marginTop: 24, borderRadius: 16 }}
        />
      </View>
    </SafeAreaView>
  );
}

