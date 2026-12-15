
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const activite = activites.find((element) => element.id === id);

  function revenir() {
    if (router.canGoBack()) router.back();
    else router.replace('/services');
  }

  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Text style={styles.texte}>
          Identifiant non reconnu : {id ?? 'absent'}
        </Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.texte}>Lieu : {activite.lieu}</Text>
      <Text style={styles.texte}>{activite.description}</Text>
      <Text style={styles.texte}>Capacité : {activite.capacite}</Text>
      <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.texte}>
        Places restantes : {activite.placesRestantes}
      </Text>
      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 16, backgroundColor: '#F2F7FD' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#123B70' },
  texte: { fontSize: 16, color: '#4C5360' },
  bouton: {
    padding: 14,
    borderRadius: 10,
    marginTop: 18,
    backgroundColor: '#123B70',
  },
  boutonTexte: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
