
import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const activitesFiltrees = activites.filter((item) => {
    const correspondCategorie =
      !categorie || item.categorie === categorie;

    const correspondDisponibilite =
      disponibles !== '1' || item.placesRestantes > 0;

    return correspondCategorie && correspondDisponibilite;
  });

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Programme des activités</Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        contentContainerStyle={styles.liste}
        ListEmptyComponent={<Text>Aucune activité trouvée.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F2F7FD',
  },
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#123B70',
    marginBottom: 14,
  },
  liste: {
    paddingBottom: 22,
  },
});
