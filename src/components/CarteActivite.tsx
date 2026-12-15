
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { Activite } from '../../data/activites';

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const complet = activite.placesRestantes === 0;

  return (
    <Link href={`/services/${activite.id}`} asChild>
      <Pressable style={styles.card}>
        <Text style={styles.titre}>{activite.titre}</Text>

        <Text style={styles.categorie}>
          Catégorie : {activite.categorie}
        </Text>

        <Text style={styles.places}>
          Places restantes : {activite.placesRestantes}
        </Text>

        <Text style={[styles.statut, complet ? styles.rouge : styles.vert]}>
          {complet ? 'Complet' : 'Disponible'}
        </Text>

        <Text style={styles.detail}>Voir les détails →</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D5E1F0',
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#123B70',
  },
  categorie: {
    marginTop: 6,
    color: '#555555',
  },
  places: {
    marginTop: 6,
    color: '#333333',
  },
  statut: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  rouge: {
    color: '#D32F2F',
  },
  vert: {
    color: '#16834A',
  },
  detail: {
    marginTop: 10,
    color: '#087F8C',
    fontWeight: 'bold',
  },
});
