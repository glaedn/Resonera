import React, { useEffect, useMemo, useState } from 'react';
import { Animated, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import type { AtlasPoint, AtlasSceneNode } from './atlasModel';

const DIAGONAL_POINTS: AtlasPoint[] = [
  { x: 16, y: 82 },
  { x: 29, y: 68 },
  { x: 43, y: 55 },
  { x: 57, y: 42 },
  { x: 71, y: 28 },
  { x: 84, y: 14 },
];

export const COMMUNITY_CENTER_POINTS: Record<string, AtlasPoint> = {
  'venue:welcome': { x: 16, y: 80 },
  'venue:market': { x: 16, y: 40 },
  'venue:dungeons': { x: 45, y: 29 },
  'venue:town-hall': { x: 64, y: 39 },
  'venue:federation': { x: 87, y: 13 },
  'venue:library': { x: 68, y: 72 },
};

// Metro's static asset loader requires literal CommonJS imports.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const COMMUNITY_CENTER_IMAGE = require('../../../assets/community-center-atlas.png');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const WORLD_ATLAS_IMAGE = require('../../../assets/world-atlas.png');

function statusColor(status: AtlasSceneNode['status']): string {
  if (status === 'completed') return '#8ef2df';
  if (status === 'active') return '#f4d58d';
  if (status === 'available') return '#c79cff';
  if (status === 'adjacent') return '#8ab8ff';
  if (status === 'blocked') return '#81758c';
  return '#74697e';
}

function pathThrough(points: AtlasPoint[]): string {
  if (points.length < 2) return '';
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const previous = points[index - 1];
    const middleX = (previous.x + point.x) / 2;
    return `${path} C ${middleX} ${previous.y}, ${middleX} ${point.y}, ${point.x} ${point.y}`;
  }, '');
}

function AtlasMarker({
  node,
  point,
  selectedId,
  plain,
  compact,
  onSelect,
}: {
  node: AtlasSceneNode;
  point: AtlasPoint;
  selectedId: string | null;
  plain: boolean;
  compact: boolean;
  onSelect: (node: AtlasSceneNode) => void;
}) {
  const chosen = selectedId === node.id;
  const dimmed = Boolean(selectedId && !chosen);
  const [opacity] = useState(() => new Animated.Value(dimmed ? 0.18 : 1));

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: dimmed ? 0.18 : 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [dimmed, opacity]);

  const color = statusColor(node.status);
  return (
    <Animated.View
      style={[
        styles.markerWrap,
        compact && styles.markerWrapCompact,
        { left: `${point.x}%`, top: `${point.y}%`, opacity },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${plain ? node.plainLabel : node.loreLabel}. ${node.skillTags.join(', ')}. ${node.status}.`}
        onPress={() => onSelect(node)}
        style={[styles.markerPressable, compact && styles.markerPressableCompact]}
      >
        <View style={[styles.orbHalo, chosen && { borderColor: color, shadowColor: color }]}>
          <View style={[styles.orb, { borderColor: color }, chosen && { backgroundColor: color }]}>
            <Text style={[styles.orbRune, chosen && styles.orbRuneChosen]}>
              {node.kind === 'task' ? '✦' : node.kind === 'community' ? '⌾' : node.kind === 'project' ? '◇' : '◆'}
            </Text>
          </View>
        </View>
        <View style={[styles.label, compact && styles.labelCompact, chosen && styles.labelChosen]}>
          <Text numberOfLines={2} style={[styles.labelText, compact && styles.labelTextCompact]}>
            {plain ? node.plainLabel : node.loreLabel}
          </Text>
          <View style={styles.tagRow}>
            {node.skillTags.slice(0, 2).map((tag) => (
              <Text numberOfLines={1} key={tag} style={[styles.tag, compact && styles.tagCompact]}>
                {tag}
              </Text>
            ))}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export function AtlasScene({
  nodes,
  selectedId,
  onSelect,
  onOpen,
  plain = false,
  image = 'world',
  points,
  connections,
  tileLabel,
}: {
  nodes: AtlasSceneNode[];
  selectedId: string | null;
  onSelect: (node: AtlasSceneNode) => void;
  onOpen?: (node: AtlasSceneNode) => void;
  plain?: boolean;
  image?: 'world' | 'community';
  points?: Record<string, AtlasPoint>;
  connections?: Array<[string, string]>;
  tileLabel?: string;
}) {
  const selected = nodes.find((node) => node.id === selectedId) || null;
  const pointById = useMemo(
    () =>
      Object.fromEntries(
        nodes.map((node, index) => [node.id, points?.[node.id] || DIAGONAL_POINTS[index % DIAGONAL_POINTS.length]])
      ),
    [nodes, points]
  );
  const routePoints = nodes.map((node) => pointById[node.id]);
  const source = image === 'community' ? COMMUNITY_CENTER_IMAGE : WORLD_ATLAS_IMAGE;

  return (
    <View style={styles.sceneWrap}>
      <ImageBackground
        source={source}
        resizeMode="cover"
        style={styles.scene}
        imageStyle={[styles.sceneImage, plain && styles.sceneImagePlain]}
      >
        <View style={[styles.sceneShade, selectedId ? styles.sceneShadeFocused : null]} />
        {tileLabel ? <Text style={styles.tileLabel}>{tileLabel}</Text> : null}
        <Svg width="100%" height="100%" viewBox="0 0 100 100" style={StyleSheet.absoluteFill} pointerEvents="none">
          {!points && routePoints.length > 1 ? (
            <Path
              d={pathThrough(routePoints)}
              fill="none"
              stroke={plain ? '#9a8da5' : '#8ef2df'}
              strokeWidth={plain ? 0.45 : 0.8}
              strokeDasharray={plain ? '1.4 1.4' : undefined}
              opacity={selectedId ? 0.28 : 0.72}
            />
          ) : null}
          {connections?.map(([from, to]) => {
            const a = pointById[from];
            const b = pointById[to];
            return a && b ? (
              <Line
                key={`${from}:${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={plain ? '#aaa0b2' : '#c79cff'}
                strokeWidth={plain ? 0.45 : 0.7}
                strokeDasharray="1.5 1.2"
                opacity={selectedId ? 0.24 : 0.65}
              />
            ) : null;
          })}
        </Svg>
        {nodes.map((node) => (
          <AtlasMarker
            key={node.id}
            node={node}
            point={pointById[node.id]}
            selectedId={selectedId}
            plain={plain}
            compact={!points}
            onSelect={onSelect}
          />
        ))}
      </ImageBackground>

      {selected ? (
        <View style={styles.unfold} accessibilityLiveRegion="polite">
          <View style={styles.unfoldThread} />
          <View style={styles.unfoldTop}>
            <Text style={styles.unfoldStatus}>{selected.status.replaceAll('_', ' ')}</Text>
            <Text style={styles.unfoldKind}>{selected.kind}</Text>
          </View>
          <Text style={styles.unfoldTitle}>{plain ? selected.plainLabel : selected.loreLabel}</Text>
          {!plain && selected.plainLabel !== selected.loreLabel ? (
            <Text style={styles.unfoldPlain}>{selected.plainLabel}</Text>
          ) : null}
          <Text style={styles.unfoldDescription}>{selected.description}</Text>
          <View style={styles.unfoldTags}>
            {selected.skillTags.map((tag) => (
              <Text key={tag} style={styles.unfoldTag}>
                {tag}
              </Text>
            ))}
          </View>
          {selected.actionLabel && onOpen ? (
            <Pressable accessibilityRole="button" onPress={() => onOpen(selected)} style={styles.openButton}>
              <Text style={styles.openButtonText}>{selected.actionLabel}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sceneWrap: { marginHorizontal: 12, marginBottom: 14 },
  scene: {
    aspectRatio: 1.5,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#55406a',
    backgroundColor: '#0c0914',
  },
  sceneImage: { opacity: 0.92 },
  sceneImagePlain: { opacity: 0.16 },
  sceneShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(5,3,12,.12)' },
  sceneShadeFocused: { backgroundColor: 'rgba(5,3,12,.34)' },
  tileLabel: {
    position: 'absolute',
    left: 12,
    top: 10,
    color: '#c7b8d1',
    backgroundColor: 'rgba(10,7,16,.74)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },
  markerWrap: { position: 'absolute', width: 120, marginLeft: -60, marginTop: -18, alignItems: 'center' },
  markerWrapCompact: { width: 108, marginLeft: -54 },
  markerPressable: { width: 120, alignItems: 'center', minHeight: 74 },
  markerPressableCompact: { width: 108 },
  orbHalo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.18)',
    backgroundColor: 'rgba(8,5,14,.54)',
    shadowOpacity: 0.7,
    shadowRadius: 12,
  },
  orb: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: '#120c1d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbRune: { color: '#fff', fontSize: 11, fontWeight: '900' },
  orbRuneChosen: { color: '#120c1d' },
  label: {
    maxWidth: 120,
    marginTop: 3,
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(10,7,16,.84)',
    borderWidth: 1,
    borderColor: 'rgba(205,178,229,.18)',
  },
  labelChosen: { backgroundColor: 'rgba(28,18,39,.96)', borderColor: '#c79cff' },
  labelCompact: { maxWidth: 108 },
  labelText: {
    color: '#fff9ee',
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowRadius: 3,
  },
  labelTextCompact: { fontSize: 9, lineHeight: 11.5 },
  tagRow: { marginTop: 3, flexDirection: 'row', justifyContent: 'center', gap: 2, width: '100%' },
  tag: {
    color: '#9ff4e8',
    backgroundColor: 'rgba(31,73,68,.7)',
    borderRadius: 5,
    paddingHorizontal: 4,
    paddingVertical: 1,
    maxWidth: 55,
    fontSize: 7.5,
    lineHeight: 9,
  },
  tagCompact: { maxWidth: 49, fontSize: 7, lineHeight: 8.5 },
  unfold: {
    marginTop: -22,
    marginHorizontal: 10,
    padding: 16,
    paddingTop: 22,
    backgroundColor: '#171020',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#4a365d',
  },
  unfoldThread: { position: 'absolute', top: -24, left: '50%', width: 2, height: 28, backgroundColor: '#8ef2df' },
  unfoldTop: { flexDirection: 'row', justifyContent: 'space-between' },
  unfoldStatus: { color: '#8ef2df', fontSize: 9, textTransform: 'uppercase', fontWeight: '900', letterSpacing: 1 },
  unfoldKind: { color: '#776b81', fontSize: 9, textTransform: 'uppercase' },
  unfoldTitle: { color: '#fff', fontSize: 19, fontWeight: '900', marginTop: 7 },
  unfoldPlain: { color: '#c7b6d0', fontSize: 11, marginTop: 3 },
  unfoldDescription: { color: '#a99caf', fontSize: 12, lineHeight: 18, marginTop: 8 },
  unfoldTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginTop: 10 },
  unfoldTag: {
    color: '#baf6ed',
    backgroundColor: '#203f3d',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 9,
  },
  openButton: {
    marginTop: 13,
    minHeight: 46,
    borderRadius: 13,
    backgroundColor: '#6542a3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  openButtonText: { color: '#fff', fontWeight: '900', fontSize: 12 },
});
