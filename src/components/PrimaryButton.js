import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors } from '../theme';

export default function PrimaryButton({ title, onPress, icon }) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      accessibilityRole="button"
    >
      {icon ? <Image source={icon} style={styles.icon} /> : null}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { width: 27, height: 27, marginRight: 20 },
  title: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
});
