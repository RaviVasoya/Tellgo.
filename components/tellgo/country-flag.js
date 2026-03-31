import { StyleSheet, Text, View } from 'react-native';
import { TellgoColors } from '../../constants/tellgo-theme';

const FLAG_RATIO = 1.36;

export function CountryFlag({ country, size = 40, style }) {
  const width = Math.round(size * FLAG_RATIO);
  const height = size;

  return (
    <View
      style={[
        styles.frame,
        {
          width: width + 10,
          height: height + 10,
          borderRadius: Math.max(10, size * 0.32),
        },
        style,
      ]}
    >
      <View
        style={[
          styles.flag,
          {
            width,
            height,
            borderRadius: Math.max(8, size * 0.22),
          },
        ]}
      >
        <FlagArtwork country={country} height={height} width={width} />
      </View>
    </View>
  );
}

function FlagArtwork({ country, width, height }) {
  switch (country) {
    case 'UAE':
      return (
        <View style={styles.full}>
          <View style={[styles.uaeRed, { width: width * 0.26 }]} />
          <View style={styles.column}>
            <View style={[styles.stripeGreen, { height: height / 3 }]} />
            <View style={[styles.stripeWhite, { height: height / 3 }]} />
            <View style={[styles.stripeBlack, { height: height / 3 }]} />
          </View>
        </View>
      );
    case 'Thailand':
      return (
        <View style={styles.column}>
          <Stripe color="#C6323C" height={0.2} />
          <Stripe color="#FFFFFF" height={0.14} />
          <Stripe color="#253B80" height={0.32} />
          <Stripe color="#FFFFFF" height={0.14} />
          <Stripe color="#C6323C" height={0.2} />
        </View>
      );
    case 'Turkey':
      return (
        <View style={[styles.full, styles.turkeyRed]}>
          <View style={[styles.turkeyOuterMoon, { width: width * 0.34, height: height * 0.34, borderRadius: height * 0.17 }]} />
          <View style={[styles.turkeyInnerMoon, { width: width * 0.26, height: height * 0.26, borderRadius: height * 0.13 }]} />
          <Text style={[styles.symbolText, { fontSize: height * 0.42, right: width * 0.16 }]}>*</Text>
        </View>
      );
    case 'Morocco':
      return (
        <View style={[styles.full, styles.moroccoRed]}>
          <Text style={[styles.moroccoStar, { fontSize: height * 0.58, lineHeight: height * 0.58 }]}>*</Text>
        </View>
      );
    case 'Spain':
      return (
        <View style={styles.column}>
          <Stripe color="#C6232D" height={0.25} />
          <View style={[styles.spainMiddle, { height: height * 0.5 }]}>
            <View style={[styles.spainCrest, { width: width * 0.14, height: height * 0.2, borderRadius: 4 }]} />
          </View>
          <Stripe color="#C6232D" height={0.25} />
        </View>
      );
    case 'Germany':
      return (
        <View style={styles.column}>
          <Stripe color="#17171A" height={1 / 3} />
          <Stripe color="#C43135" height={1 / 3} />
          <Stripe color="#F5C43C" height={1 / 3} />
        </View>
      );
    case 'USA':
      return (
        <View style={styles.column}>
          <View style={styles.column}>
            {Array.from({ length: 7 }).map((_, index) => (
              <View
                key={`usa-stripe-${index}`}
                style={[
                  styles.usaStripe,
                  {
                    backgroundColor: index % 2 === 0 ? '#C93442' : '#FFFFFF',
                    height: height / 7,
                  },
                ]}
              />
            ))}
          </View>
          <View style={[styles.usaCanton, { width: width * 0.46, height: height * 0.54 }]}>
            <View style={styles.usaDotsRow}>
              <View style={styles.usaDot} />
              <View style={styles.usaDot} />
              <View style={styles.usaDot} />
            </View>
            <View style={styles.usaDotsRow}>
              <View style={styles.usaDot} />
              <View style={styles.usaDot} />
            </View>
            <View style={styles.usaDotsRow}>
              <View style={styles.usaDot} />
              <View style={styles.usaDot} />
              <View style={styles.usaDot} />
            </View>
          </View>
        </View>
      );
    case 'Egypt':
      return (
        <View style={styles.column}>
          <Stripe color="#D23E42" height={1 / 3} />
          <View style={[styles.egyptMiddle, { height: height / 3 }]}>
            <View style={[styles.egyptSeal, { width: width * 0.14, height: height * 0.18, borderRadius: 3 }]} />
          </View>
          <Stripe color="#17171A" height={1 / 3} />
        </View>
      );
    default:
      return (
        <View style={styles.fallback}>
          <View style={styles.fallbackBand} />
          <View style={[styles.fallbackBand, styles.fallbackBandMid]} />
          <View style={styles.fallbackBand} />
        </View>
      );
  }
}

function Stripe({ color, height }) {
  return <View style={{ flex: height, backgroundColor: color }} />;
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6DDF3',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: TellgoColors.shadow,
    shadowOpacity: 1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  flag: {
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  full: {
    flex: 1,
    width: '100%',
    height: '100%',
    flexDirection: 'row',
  },
  column: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  uaeRed: {
    backgroundColor: '#D63A43',
  },
  stripeGreen: {
    backgroundColor: '#1FA15D',
  },
  stripeWhite: {
    backgroundColor: '#FFFFFF',
  },
  stripeBlack: {
    backgroundColor: '#131417',
  },
  turkeyRed: {
    backgroundColor: '#D83942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  turkeyOuterMoon: {
    position: 'absolute',
    left: '28%',
    backgroundColor: '#FFFFFF',
  },
  turkeyInnerMoon: {
    position: 'absolute',
    left: '35%',
    backgroundColor: '#D83942',
  },
  symbolText: {
    position: 'absolute',
    color: '#FFFFFF',
    fontWeight: '900',
    top: '18%',
  },
  moroccoRed: {
    backgroundColor: '#C7343B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moroccoStar: {
    color: '#0F8A4C',
    fontWeight: '900',
  },
  spainMiddle: {
    flex: 1,
    backgroundColor: '#F0C241',
    justifyContent: 'center',
  },
  spainCrest: {
    marginLeft: '18%',
    backgroundColor: '#B23139',
  },
  usaStripe: {
    width: '100%',
  },
  usaCanton: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#234087',
    paddingHorizontal: 4,
    paddingVertical: 3,
    gap: 2,
  },
  usaDotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  usaDot: {
    width: 2.5,
    height: 2.5,
    borderRadius: 1.25,
    backgroundColor: '#FFFFFF',
  },
  egyptMiddle: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  egyptSeal: {
    backgroundColor: '#D8A62C',
  },
  fallback: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: '#E8E0F4',
  },
  fallbackBand: {
    flex: 1,
    backgroundColor: '#7A4FB0',
  },
  fallbackBandMid: {
    backgroundColor: '#FFFFFF',
  },
});
