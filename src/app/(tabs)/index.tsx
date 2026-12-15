
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const nombreActivites = activites.length;

  const activitesCompletes = activites.filter(
    (item) => item.placesRestantes === 0
  ).length;

  const activitesDisponibles = activites.filter(
    (item) => item.placesRestantes > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, item) => total + item.placesRestantes,
    0
  );

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.texte}>Programme du campus</Text>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{nombreActivites}</Text>
        <Text>Activités au total</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{activitesCompletes}</Text>
        <Text>Activité complète</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{activitesDisponibles}</Text>
        <Text>Activités disponibles</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{totalPlaces}</Text>
        <Text>Places restantes</Text>
      </View>

      <Link href="/services" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>
            Toutes les activités
          </Text>
        </Pressable>
      </Link>

      <Link
        href="/services?categorie=atelier&disponibles=1"
        asChild
      >
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>
            Ateliers disponibles
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#F2F7FD',
  },
  titre: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#123B70',
  },
  texte: {
    fontSize: 17,
    color: '#4C5360',
  },
  statistique: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#087F8C',
  },
  bouton: {
    backgroundColor: '#123B70',
    padding: 14,
    borderRadius: 12,
  },
  boutonTexte: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
