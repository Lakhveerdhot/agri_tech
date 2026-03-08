import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  FlatList,
  ListRenderItem,
  Image,
  ImageSourcePropType,
} from 'react-native';
import React from 'react';

type CardItem = {
  id: string;
  name: string;
  color: string;
  image: ImageSourcePropType;
};

const FlatCards = () => {
  const colorScheme = useColorScheme();

const data: CardItem[] = [
  { id: '1', name: 'Lemon', color: 'red', image: require('../assets/images/lemon.png') },
  { id: '2', name: 'Avocado', color: 'blue', image: require('../assets/images/Avg.png') },
  { id: '3', name: 'Broccoli', color: 'green', image: require('../assets/images/Broccoli.png') },
  { id: '4', name: 'Raspberry', color: 'orange', image: require('../assets/images/Raspberry.png') },
  { id: '5', name: 'Turmeric', color: 'purple', image: require('../assets/images/TurmericRoot.png') },
  { id: '6', name: 'Lemon 2', color: 'black', image: require('../assets/images/lemon.png') },
];

  const renderItem: ListRenderItem<CardItem> = ({ item }) => (
    <View style={[styles.card, { backgroundColor: item.color }]}>
      
      
      <Image source={item.image} style={styles.cardImage} />

      <Text style={styles.cardText}>{item.name}</Text>

    </View>
  );

  return (
    <View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop:5,
    paddingHorizontal: 8,
    borderLeftWidth:5,
    
  },

  headingText: {
    marginTop:5,
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    marginBottom: 8,
  },

  card: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 100,
    borderRadius: 20,
    marginRight: 12,
    elevation: 5,
    marginTop:5,
  },

  cardImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 8,
  },

  cardText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default FlatCards;