import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  RadialGradient as SvgRadialGradient,
  Stop,
  Rect,
  Circle,
  Path,
  G,
  Line,
} from 'react-native-svg';
import { VectorQRCode, AltCrewIcon } from './AltCrewGraphics';

interface HorizontalPassProps {
  crewName?: string;
  title: string;
  meta: string;
  qrValue?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

/**
 * Screen 50 Horizontal Holographic Ticket Pass
 * Features vivid holographic gradient, perforated tear notches, QR code, and crew badge.
 */
export const HolographicHorizontalPass: React.FC<HorizontalPassProps> = ({
  crewName = 'STRIDE COLLECTIVE',
  title,
  meta,
  qrValue = 'SC-SUNRISE-10K-PRIYA-7701',
  onPress,
  style,
}) => {
  const cardWidth = 340;
  const cardHeight = 114;
  const stubX = 246; // X position where perforation separates ticket details from QR stub

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[styles.horizontalCardWrap, style]}
    >
      <View style={{ width: '100%', height: cardHeight, position: 'relative' }}>
        {/* SVG Holographic Background & Scallop Cutouts */}
        <Svg
          width="100%"
          height={cardHeight}
          viewBox={`0 0 ${cardWidth} ${cardHeight}`}
          style={StyleSheet.absoluteFill}
        >
          <Defs>
            <SvgLinearGradient id="horizHolo" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#9C27B0" />
              <Stop offset="22%" stopColor="#FF1493" />
              <Stop offset="55%" stopColor="#FF4081" />
              <Stop offset="78%" stopColor="#00E5FF" />
              <Stop offset="100%" stopColor="#FFD54F" />
            </SvgLinearGradient>

            <SvgLinearGradient id="shimmerOverlay" x1="100%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <Stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.0" />
              <Stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
            </SvgLinearGradient>
          </Defs>

          {/* Ticket Base Path with Top & Bottom Perforation Notches at stubX */}
          <Path
            d={`
              M 16 0
              L ${stubX - 9} 0
              A 9 9 0 0 0 ${stubX + 9} 0
              L ${cardWidth - 16} 0
              Q ${cardWidth} 0 ${cardWidth} 16
              L ${cardWidth} ${cardHeight - 16}
              Q ${cardWidth} ${cardHeight} ${cardWidth - 16} ${cardHeight}
              L ${stubX + 9} ${cardHeight}
              A 9 9 0 0 0 ${stubX - 9} ${cardHeight}
              L 16 ${cardHeight}
              Q 0 ${cardHeight} 0 ${cardHeight - 16}
              L 0 16
              Q 0 0 16 0
              Z
            `}
            fill="url(#horizHolo)"
          />

          {/* Shimmer Highlight */}
          <Path
            d={`
              M 16 0
              L ${stubX - 9} 0
              A 9 9 0 0 0 ${stubX + 9} 0
              L ${cardWidth - 16} 0
              Q ${cardWidth} 0 ${cardWidth} 16
              L ${cardWidth} ${cardHeight - 16}
              Q ${cardWidth} ${cardHeight} ${cardWidth - 16} ${cardHeight}
              L ${stubX + 9} ${cardHeight}
              A 9 9 0 0 0 ${stubX - 9} ${cardHeight}
              L 16 ${cardHeight}
              Q 0 ${cardHeight} 0 ${cardHeight - 16}
              L 0 16
              Q 0 0 16 0
              Z
            `}
            fill="url(#shimmerOverlay)"
          />

          {/* Vertical Perforation Dashed Line */}
          <Line
            x1={stubX}
            y1={12}
            x2={stubX}
            y2={cardHeight - 12}
            stroke="#08090C"
            strokeWidth="1.6"
            strokeDasharray="4, 4"
            opacity={0.35}
          />
        </Svg>

        {/* Foreground Content */}
        <View style={styles.horizCardContent}>
          {/* Left Details */}
          <View style={styles.horizLeft}>
            {/* Crew Row */}
            <View style={styles.crewRow}>
              <View style={styles.scBadgeMini}>
                <Text style={styles.scBadgeMiniText}>SC</Text>
              </View>
              <Text style={styles.crewNameText}>{crewName.toUpperCase()}</Text>
            </View>

            {/* Event Title */}
            <Text style={styles.horizTitle} numberOfLines={2}>
              {title.toUpperCase()}
            </Text>

            {/* Event Meta */}
            <Text style={styles.horizMeta}>{meta.toUpperCase()}</Text>
          </View>

          {/* Right Stub: QR Code + Altcrew Icon */}
          <View style={styles.horizRightStub}>
            <View style={styles.qrWhiteBoxMini}>
              <VectorQRCode code={qrValue} size={42} />
            </View>
            <View style={{ marginTop: 4 }}>
              <AltCrewIcon size={12} />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

interface VerticalPassProps {
  crewName?: string;
  title1?: string;
  title2?: string;
  title3?: string;
  admitLabel?: string;
  date?: string;
  start?: string;
  meet?: string;
  pace?: string;
  name?: string;
  price?: string;
  qrValue?: string;
  serialNumber?: string;
  isGlowing?: boolean; // Screen 53 Day-of Neon Glow!
  style?: ViewStyle;
}

/**
 * Screen 51 & 53 Holographic Vertical Ticket Pass
 * Exactly reproduces the iridescent glowing ticket with scalloped teeth edges,
 * side perforation notches, Anton typography, and cream QR container.
 */
export const HolographicVerticalPass: React.FC<VerticalPassProps> = ({
  crewName = 'STRIDE COLLECTIVE',
  title1 = 'SUNDAY',
  title2 = 'SUNRISE',
  title3 = '10K',
  admitLabel = 'ADMIT ONE · GENERAL',
  date = 'SUN 18 OCT',
  start = '5:30 AM',
  meet = 'GATE 3',
  pace = 'MEDIUM',
  name = 'PRIYA S.',
  price = '₹299',
  qrValue = 'SC-SUNRISE-10K-PRIYA-7701',
  serialNumber = 'SC-0112\n-7701',
  isGlowing = false,
  style,
}) => {
  const width = 316;
  const height = 510;
  const perforationY = 88; // Y position of the horizontal perforation line

  return (
    <View style={[styles.vertPassWrapper, isGlowing && styles.neonGlowWrap, style]}>
      {/* Outer Neon Aura Backdrop when glowing */}
      {isGlowing && (
        <View style={styles.outerGlowAura}>
          <Svg width={width + 36} height={height + 36} style={StyleSheet.absoluteFill}>
            <Defs>
              <SvgRadialGradient id="neonAura" cx="50%" cy="50%" r="50%">
                <Stop offset="65%" stopColor="#00F0FF" stopOpacity="0.55" />
                <Stop offset="85%" stopColor="#FF1493" stopOpacity="0.3" />
                <Stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
              </SvgRadialGradient>
            </Defs>
            <Rect
              x="0"
              y="0"
              width={width + 36}
              height={height + 36}
              rx="30"
              fill="url(#neonAura)"
            />
          </Svg>
        </View>
      )}

      <View style={{ width, height, position: 'relative' }}>
        {/* SVG Ticket with Scalloped Teeth on Top and Bottom & Side Notches */}
        <Svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={StyleSheet.absoluteFill}
        >
          <Defs>
            <SvgLinearGradient id="vertHoloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#8A2BE2" />
              <Stop offset="20%" stopColor="#D91E88" />
              <Stop offset="45%" stopColor="#FF2E93" />
              <Stop offset="70%" stopColor="#00E5FF" />
              <Stop offset="90%" stopColor="#FFB300" />
              <Stop offset="100%" stopColor="#FFE082" />
            </SvgLinearGradient>

            <SvgLinearGradient id="grainShimmer" x1="80%" y1="0%" x2="20%" y2="100%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <Stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <Stop offset="70%" stopColor="#08090C" stopOpacity="0.08" />
              <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
            </SvgLinearGradient>
          </Defs>

          {/* Ticket Body Path with Scalloped Edges and Side Perforation Notches */}
          <Path
            d={`
              M 16 8
              Q 26 2 36 8 Q 46 2 56 8 Q 66 2 76 8 Q 86 2 96 8 Q 106 2 116 8
              Q 126 2 136 8 Q 146 2 156 8 Q 166 2 176 8 Q 186 2 196 8 Q 206 2 216 8
              Q 226 2 236 8 Q 246 2 256 8 Q 266 2 276 8 Q 286 2 296 8
              L ${width - 16} 8
              Q ${width} 8 ${width} 20
              L ${width} ${perforationY - 11}
              A 11 11 0 0 0 ${width} ${perforationY + 11}
              L ${width} ${height - 20}
              Q ${width} ${height - 8} ${width - 16} ${height - 8}
              Q 296 ${height - 2} 286 ${height - 8} Q 276 ${height - 2} 266 ${height - 8}
              Q 256 ${height - 2} 246 ${height - 8} Q 236 ${height - 2} 226 ${height - 8}
              Q 216 ${height - 2} 206 ${height - 8} Q 196 ${height - 2} 186 ${height - 8}
              Q 176 ${height - 2} 166 ${height - 8} Q 156 ${height - 2} 146 ${height - 8}
              Q 136 ${height - 2} 126 ${height - 8} Q 116 ${height - 2} 106 ${height - 8}
              Q 96 ${height - 2} 86 ${height - 8} Q 76 ${height - 2} 66 ${height - 8}
              Q 56 ${height - 2} 46 ${height - 8} Q 36 ${height - 2} 26 ${height - 8}
              L 16 ${height - 8}
              Q 0 ${height - 8} 0 ${height - 20}
              L 0 ${perforationY + 11}
              A 11 11 0 0 0 0 ${perforationY - 11}
              L 0 20
              Q 0 8 16 8
              Z
            `}
            fill="url(#vertHoloGrad)"
          />

          {/* Shimmer Finish */}
          <Path
            d={`
              M 16 8
              Q 26 2 36 8 Q 46 2 56 8 Q 66 2 76 8 Q 86 2 96 8 Q 106 2 116 8
              Q 126 2 136 8 Q 146 2 156 8 Q 166 2 176 8 Q 186 2 196 8 Q 206 2 216 8
              Q 226 2 236 8 Q 246 2 256 8 Q 266 2 276 8 Q 286 2 296 8
              L ${width - 16} 8
              Q ${width} 8 ${width} 20
              L ${width} ${perforationY - 11}
              A 11 11 0 0 0 ${width} ${perforationY + 11}
              L ${width} ${height - 20}
              Q ${width} ${height - 8} ${width - 16} ${height - 8}
              Q 296 ${height - 2} 286 ${height - 8} Q 276 ${height - 2} 266 ${height - 8}
              Q 256 ${height - 2} 246 ${height - 8} Q 236 ${height - 2} 226 ${height - 8}
              Q 216 ${height - 2} 206 ${height - 8} Q 196 ${height - 2} 186 ${height - 8}
              Q 176 ${height - 2} 166 ${height - 8} Q 156 ${height - 2} 146 ${height - 8}
              Q 136 ${height - 2} 126 ${height - 8} Q 116 ${height - 2} 106 ${height - 8}
              Q 96 ${height - 2} 86 ${height - 8} Q 76 ${height - 2} 66 ${height - 8}
              Q 56 ${height - 2} 46 ${height - 8} Q 36 ${height - 2} 26 ${height - 8}
              L 16 ${height - 8}
              Q 0 ${height - 8} 0 ${height - 20}
              L 0 ${perforationY + 11}
              A 11 11 0 0 0 0 ${perforationY - 11}
              L 0 20
              Q 0 8 16 8
              Z
            `}
            fill="url(#grainShimmer)"
          />

          {/* Horizontal Perforation Dashed Line */}
          <Line
            x1={14}
            y1={perforationY}
            x2={width - 14}
            y2={perforationY}
            stroke="#08090C"
            strokeWidth="1.6"
            strokeDasharray="5, 4"
            opacity={0.32}
          />
        </Svg>

        {/* Card Inner Content */}
        <View style={styles.vertInnerContainer}>
          {/* Top Crew Presentation Header */}
          <View style={styles.vertHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={styles.scBadge}>
                <Text style={styles.scBadgeText}>SC</Text>
              </View>
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.presentedByText}>PRESENTED BY</Text>
                <Text style={styles.vertCrewTitle}>{crewName.toUpperCase()}</Text>
              </View>
            </View>

            <View style={{ marginRight: 6 }}>
              <AltCrewIcon size={20} />
            </View>
          </View>

          {/* Under perforation gap */}
          <View style={{ height: 26 }} />

          {/* Admit One General */}
          <Text style={styles.admitOneText}>{admitLabel.toUpperCase()}</Text>

          {/* Giant Title Stack */}
          <View style={styles.titleStack}>
            <Text style={styles.giantTitleLine}>{title1}</Text>
            <Text style={styles.giantTitleLine}>{title2}</Text>
            <Text style={styles.giantTitleLine}>{title3}</Text>
          </View>

          {/* 3-Column Metadata Grid */}
          <View style={styles.metaGrid}>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>DATE</Text>
              <Text style={styles.metaValue}>{date}</Text>
              <View style={{ height: 10 }} />
              <Text style={styles.metaLabel}>PACE</Text>
              <Text style={styles.metaValue}>{pace}</Text>
            </View>

            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>START</Text>
              <Text style={styles.metaValue}>{start}</Text>
              <View style={{ height: 10 }} />
              <Text style={styles.metaLabel}>NAME</Text>
              <Text style={styles.metaValue}>{name}</Text>
            </View>

            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>MEET</Text>
              <Text style={styles.metaValue}>{meet}</Text>
              <View style={{ height: 10 }} />
              <Text style={styles.metaLabel}>PAID</Text>
              <Text style={styles.metaValue}>{price}</Text>
            </View>
          </View>

          {/* Bottom QR Section */}
          <View style={styles.bottomQrSection}>
            {/* White Rounded Container for QR Code */}
            <View style={styles.qrWhiteBox}>
              <VectorQRCode code={qrValue} size={110} />
            </View>

            {/* Right Information & Serial */}
            <View style={styles.qrSideDetails}>
              <Text style={styles.scanAtGateText}>SCAN AT GATE 3</Text>
              <Text style={styles.serialCodeText}>{serialNumber}</Text>

              <View style={styles.badgePairRow}>
                <View style={styles.scBadgeMicro}>
                  <Text style={styles.scBadgeMicroText}>SC</Text>
                </View>
                <Text style={styles.dotSeparator}>•</Text>
                <AltCrewIcon size={14} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  horizontalCardWrap: {
    marginVertical: 6,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#FF2E93',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  horizCardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  horizLeft: {
    flex: 1,
    paddingRight: 16,
    justifyContent: 'center',
  },
  crewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  scBadgeMini: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  scBadgeMiniText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 9,
    color: '#08090C',
    fontWeight: '800',
  },
  crewNameText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.5,
  },
  horizTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 19,
    color: '#08090C',
    lineHeight: 22,
    letterSpacing: 0.2,
    marginBottom: 3,
  },
  horizMeta: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.3,
    opacity: 0.85,
  },
  horizRightStub: {
    width: 66,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrWhiteBoxMini: {
    padding: 4,
    backgroundColor: '#FFF2DC',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  // Vertical Pass Styles
  vertPassWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  neonGlowWrap: {
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 24,
    elevation: 15,
  },
  outerGlowAura: {
    position: 'absolute',
    top: -18,
    left: -18,
    right: -18,
    bottom: -18,
    zIndex: -1,
  },
  vertInnerContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 22,
  },
  vertHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 44,
  },
  scBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scBadgeText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 13,
    color: '#08090C',
  },
  presentedByText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 8.5,
    color: '#08090C',
    letterSpacing: 0.8,
    opacity: 0.8,
  },
  vertCrewTitle: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#08090C',
    letterSpacing: 0.6,
  },
  admitOneText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 1.2,
    marginBottom: 4,
    opacity: 0.85,
  },
  titleStack: {
    marginBottom: 12,
  },
  giantTitleLine: {
    fontFamily: 'Anton_400Regular',
    fontSize: 34,
    color: '#08090C',
    lineHeight: 36,
    letterSpacing: 0.4,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingRight: 6,
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 8.5,
    color: '#08090C',
    opacity: 0.65,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  metaValue: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11.5,
    color: '#08090C',
    letterSpacing: 0.3,
  },
  bottomQrSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  qrWhiteBox: {
    padding: 8,
    backgroundColor: '#FFF2DC',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  qrSideDetails: {
    flex: 1,
    paddingLeft: 14,
    justifyContent: 'center',
  },
  scanAtGateText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#08090C',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  serialCodeText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.8,
    lineHeight: 18,
    marginBottom: 8,
  },
  badgePairRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scBadgeMicro: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scBadgeMicroText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 8.5,
    color: '#08090C',
  },
  dotSeparator: {
    fontSize: 12,
    color: '#08090C',
    marginHorizontal: 5,
  },
});
