
import { StyleSheet, Text, View } from 'react-native';

export default function Informations() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Informations</Text>

      <Text style={styles.texte}>
        Faculté des Sciences Appliquées (FSA)
      </Text>

      <Text style={styles.texte}>
        Module : Développement mobile - IAIL S5
      </Text>

      <Text style={styles.note}>
        Les données de CampusActivités sont stockées localement.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#F2F7FD',
  },
  titre: {
    fontSize: 23,
    color: '#123B70',
    fontWeight: 'bold',
  },
  texte: {
    fontSize: 16,
    color: '#4C5360',
  },
  note: {
    marginTop: 10,
    color: '#087F8C',
    fontSize: 15,
  },
});
