import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import {
  Button,
  Card,
  Chip,
  Dialog,
  PaperProvider,
  Searchbar,
} from 'react-native-paper';
import Announcements from '../src/Announcements';

test('combines Turkish search and category filters and opens a result', async () => {
  let renderer;
  await act(() => {
    renderer = ReactTestRenderer.create(
      <PaperProvider settings={{ icon: () => null }}>
        <Announcements />
      </PaperProvider>,
    );
  });
  const getCards = () => renderer.root.findAllByType(Card);
  const search = query =>
    act(() => renderer.root.findByType(Searchbar).props.onChangeText(query));
  const chooseCategory = label =>
    act(() =>
      renderer.root
        .findAllByType(Chip)
        .find(chip => chip.props.children === label)
        .props.onPress(),
    );

  expect(getCards()).toHaveLength(3);
  await search('SUBE');
  expect(getCards()).toHaveLength(2);

  await chooseCategory('Eğitim');
  expect(getCards()).toHaveLength(0);
  await chooseCategory('Etkinlik');
  expect(getCards()).toHaveLength(1);

  await act(() => getCards()[0].props.onPress());
  expect(renderer.root.findByType(Dialog).props.visible).toBe(true);
  await act(() =>
    renderer.root
      .findAllByType(Button)
      .find(button => button.props.children === 'Kapat')
      .props.onPress(),
  );
  expect(renderer.root.findByType(Dialog).props.visible).toBe(false);
  await act(() => renderer.unmount());
});
