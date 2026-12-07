import React, {useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Button, Card, HelperText, Text, TextInput} from 'react-native-paper';

export default function AuthScreen({register, onSwitch, onSuccess}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [valid, setValid] = useState(false);
  const title = register ? 'Kayıt ol' : 'Giriş yap';

  function submit() {
    let error = '';
    if (register && !name.trim()) error = 'Ad ve soyadını gir.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      error = 'Geçerli bir e-posta adresi gir.';
    } else if (password.length < 6) {
      error = 'Şifre en az 6 karakter olmalı.';
    } else if (register && password !== confirmation) {
      error = 'Şifreler eşleşmiyor.';
    }
    setValid(!error);
    setMessage(error);
    if (!error) onSuccess({name: name.trim(), email: email.trim()});
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>TÜRK BÜRO-SEN</Text>
        <Text variant="headlineLarge" style={styles.heading}>{title}</Text>
        <Card mode="outlined" style={styles.card}>
          <Card.Content style={styles.fields}>
            {register && (
              <TextInput mode="outlined" label="Ad soyad" value={name} onChangeText={setName} autoCapitalize="words" />
            )}
            <TextInput mode="outlined" label="E-posta" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
            <TextInput
              mode="outlined"
              label="Şifre"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!visible}
              autoCapitalize="none"
              autoCorrect={false}
              right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} accessibilityLabel={visible ? 'Şifreyi gizle' : 'Şifreyi göster'} onPress={() => setVisible(value => !value)} />}
            />
            {register && (
              <TextInput mode="outlined" label="Şifre tekrarı" value={confirmation} onChangeText={setConfirmation} secureTextEntry autoCapitalize="none" autoCorrect={false} />
            )}
            {Boolean(message) && <HelperText type={valid ? 'info' : 'error'} accessibilityLiveRegion="polite">{message}</HelperText>}
            <Button mode="contained" onPress={submit}>{title}</Button>
            <Button onPress={onSwitch}>{register ? 'Hesabın var mı? Giriş yap' : 'Hesabın yok mu? Kayıt ol'}</Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#EDF2F8'},
  content: {flexGrow: 1, justifyContent: 'center', padding: 24},
  brand: {color: '#9C2536', fontSize: 14, fontWeight: '800', letterSpacing: 2},
  heading: {color: '#132B46', fontWeight: '800', marginTop: 8, marginBottom: 20},
  card: {backgroundColor: '#FFFFFF', borderColor: '#D6E0EB'},
  fields: {gap: 12},
});

