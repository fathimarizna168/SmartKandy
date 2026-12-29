import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme';
import PrimaryButton from './PrimaryButton';

// One row of the list. Rows with a "level" (0 to 100) also show a bar.
function DetailRow({ item }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowTop}>
        <Text style={styles.rowName}>{item.name}</Text>
        <Text style={styles.rowStatus}>{item.status}</Text>
      </View>
      <Text style={styles.rowInfo}>{item.info}</Text>
      {item.level !== undefined ? (
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${item.level}%` }]} />
        </View>
      ) : null}
    </View>
  );
}

// A panel that slides up from the bottom and lists the details of one card.
export default function DetailsModal({ visible, service, onClose }) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Tapping the dark area above the panel closes it. */}
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
          accessibilityLabel="Close details"
        />
        <View style={[styles.panel, { paddingBottom: insets.bottom + 20 }]}>
          <Text style={styles.title}>{service.title}</Text>
          <FlatList
            style={styles.list}
            data={service.items}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => <DetailRow item={item} />}
          />
          <PrimaryButton title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  backdrop: { flex: 1 },
  panel: {
    maxHeight: '80%',
    paddingHorizontal: 28,
    paddingTop: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 14,
  },
  list: { flexGrow: 0, flexShrink: 1, marginBottom: 14 },
  row: {
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between' },
  rowName: {
    flex: 1,
    marginRight: 10,
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  rowStatus: { fontSize: 14, fontWeight: 'bold', color: colors.primary },
  rowInfo: { fontSize: 13, color: '#444444', marginTop: 4 },
  barTrack: {
    height: 8,
    marginTop: 10,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.field,
  },
  barFill: { height: 8, borderRadius: 4, backgroundColor: colors.primary },
});
