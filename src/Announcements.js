import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  Dialog,
  Portal,
  Searchbar,
  Text,
} from 'react-native-paper';

const categories = ['Tümü', 'Duyuru', 'Eğitim', 'Etkinlik'];

const announcements = [
  {
    id: 'iletisim',
    category: 'Duyuru',
    title: 'İletişim bilgileri hatırlatması',
    summary:
      'İletişim bilgilerini güncel tutmak için neleri kontrol etmelisin?',
    body: 'E-posta adresini ve telefon numaranı düzenli olarak kontrol et. Bilgilerin değiştiğinde güncelleme adımlarını öğrenmek için bağlı olduğun şubeyle iletişime geç.',
  },
  {
    id: 'temel-haklar',
    category: 'Eğitim',
    title: 'Kamu çalışanları için temel haklar',
    summary: 'Çalışma hayatına ilişkin örnek eğitim başlıklarını incele.',
    body: 'Örnek eğitim, çalışma süreleri ve izin hakları gibi başlıkları tanıtır. Katılımcılar kendi kurumlarına ilişkin sorularını önceden hazırlayabilir.',
  },
  {
    id: 'tanisma',
    category: 'Etkinlik',
    title: 'Şube tanışma toplantısı',
    summary: 'Yeni üyeler için örnek bir toplantı gündemi.',
    body: 'Örnek gündem şube temsilcilerinin tanıtımı, üyelerin sorularının alınması ve şubeyle iletişim yollarının paylaşılmasını içerir.',
  },
];

function normalizeSearch(value) {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}

export default function Announcements() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [selected, setSelected] = useState(null);
  const search = normalizeSearch(query);
  const visible = announcements.filter(item => {
    const matchesCategory =
      category === categories[0] || category === item.category;
    return (
      matchesCategory &&
      normalizeSearch(`${item.title} ${item.summary} ${item.body}`).includes(
        search,
      )
    );
  });

  function closeDetails() {
    setSelected(null);
  }

  return (
    <View style={styles.content}>
      <Text variant="bodySmall" style={styles.muted}>
        Örnek duyurular
      </Text>
      <Searchbar
        accessibilityLabel="Duyurularda ara"
        placeholder="Duyurularda ara"
        value={query}
        onChangeText={setQuery}
      />
      <View style={styles.filters}>
        {categories.map(label => (
          <Chip
            key={label}
            selected={category === label}
            onPress={() => setCategory(label)}
          >
            {label}
          </Chip>
        ))}
      </View>
      {visible.length === 0 && (
        <Text accessibilityLiveRegion="polite" style={styles.empty}>
          Aramana uygun duyuru bulunamadı.
        </Text>
      )}
      {visible.map(item => (
        <Card
          key={item.id}
          mode="outlined"
          style={styles.card}
          accessibilityLabel={`${item.title}, ${item.category}`}
          onPress={() => setSelected(item)}
        >
          <Card.Content style={styles.cardContent}>
            <Text variant="labelMedium" style={styles.category}>
              {item.category}
            </Text>
            <Text variant="titleMedium">{item.title}</Text>
            <Text variant="bodyMedium">{item.summary}</Text>
          </Card.Content>
        </Card>
      ))}
      <Portal>
        <Dialog visible={Boolean(selected)} onDismiss={closeDetails}>
          <Dialog.Title>{selected?.title}</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{selected?.body}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={closeDetails}>Kapat</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12, marginBottom: 8 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  muted: { color: '#52647A' },
  empty: { color: '#52647A', paddingVertical: 12 },
  card: { backgroundColor: '#FFFFFF', borderColor: '#D6E0EB' },
  cardContent: { gap: 4 },
  category: { color: '#173A62' },
});
