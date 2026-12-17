'use client';

import { View, Text, StyleSheet } from '@react-pdf/renderer';

interface CelebrityCardProps {
  name: string;
  profession: string;
  similarity: string;
  iconicLook: string;
  signatureColors: string[];
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F5EFE7',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2A1F1A',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nameSection: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: 'Pretendard',
    color: '#2A1F1A',
    marginRight: 8,
  },
  profession: {
    fontSize: 9,
    color: '#7A6D64',
    fontFamily: 'Pretendard',
  },
  colorDots: {
    flexDirection: 'row',
    gap: 4,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#fff',
  },
  similarity: {
    fontSize: 10,
    lineHeight: 1.45,
    color: '#3B302A',
    fontFamily: 'Pretendard',
    marginBottom: 8,
  },
  iconicBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
  },
  iconicLabel: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#2A1F1A',
    marginRight: 6,
    marginTop: 1,
  },
  iconicText: {
    fontSize: 9.5,
    color: '#4F433C',
    fontFamily: 'Pretendard',
    lineHeight: 1.5,
    flex: 1,
  },
});

export function CelebrityCard({
  name, profession, similarity, iconicLook, signatureColors,
}: CelebrityCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: signatureColors[0] ?? '#2A1F1A' }]}>
      <View style={styles.topRow}>
        <View style={styles.nameSection}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.profession}>{profession}</Text>
        </View>
        <View style={styles.colorDots}>
          {signatureColors.slice(0, 3).map((color, i) => (
            <View key={i} style={[styles.colorDot, { backgroundColor: color }]} />
          ))}
        </View>
      </View>

      <Text style={styles.similarity}>{similarity}</Text>

      <View style={styles.iconicBox}>
        <Text style={styles.iconicLabel}>Signature look</Text>
        <Text style={styles.iconicText}>{iconicLook}</Text>
      </View>
    </View>
  );
}
