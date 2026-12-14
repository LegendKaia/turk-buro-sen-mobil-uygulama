import React, {useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Button, Card, Text} from 'react-native-paper';
import Announcements from './Announcements';

const sections = {
  home: {title: 'Ana sayfa', description: 'Haberleri ve eğitimleri buradan takip edebilirsin.'},
  news: {title: 'Haberler ve duyurular'},
  education: {title: 'Eğitimler', description: 'Henüz yayınlanmış bir eğitim yok.'},
  profile: {title: 'Profil', description: 'Bu bilgiler yalnızca mevcut demo oturumu içindir.'},
};

export default function HomeScreen({user, onLogout}) {
  const [section, setSection] = useState('home');
  const current = sections[section];
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>TÜRK BÜRO-SEN</Text>
        <Text variant="headlineMedium" style={styles.heading}>{current.title}</Text>
        <Text style={styles.notice}>Demo: Giriş ve kayıt henüz gerçek bir hesaba bağlı değildir.</Text>
        {section === 'news' ? (
          <Announcements />
        ) : (
          <Card mode="outlined" style={styles.card}>
            <Card.Content style={styles.cardContent}>
              {section === 'home' && <Text variant="titleMedium">Hoş geldin{user.name ? `, ${user.name}` : ''}!</Text>}
              <Text>{current.description}</Text>
              {section === 'profile' && <Text>E-posta: {user.email}</Text>}
            </Card.Content>
          </Card>
        )}
        <Button mode={section === 'home' ? 'contained' : 'outlined'} onPress={() => setSection('home')}>Ana sayfa</Button>
        <Button mode={section === 'news' ? 'contained' : 'outlined'} onPress={() => setSection('news')}>Haberler ve duyurular</Button>
        <Button mode={section === 'education' ? 'contained' : 'outlined'} onPress={() => setSection('education')}>Eğitimler</Button>
        <Button mode={section === 'profile' ? 'contained' : 'outlined'} onPress={() => setSection('profile')}>Profil</Button>
        <Button onPress={onLogout}>Çıkış yap</Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#EDF2F8'},
  content: {flexGrow: 1, padding: 24, gap: 12},
  brand: {color: '#9C2536', fontSize: 14, fontWeight: '800', letterSpacing: 2},
  heading: {color: '#132B46', fontWeight: '800'},
  notice: {color: '#52647A', marginBottom: 4},
  card: {backgroundColor: '#FFFFFF', borderColor: '#D6E0EB', marginBottom: 8},
  cardContent: {gap: 8},
});
