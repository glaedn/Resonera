import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Line, Rect } from 'react-native-svg';
import { useWorldState } from '../../data/queries';
import { useStore } from '../../state/store';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

function coordinate(index: number, total: number) {
  const columns = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(total))));
  return { x: 14 + (index % columns) * (72 / Math.max(1, columns - 1)), y: 18 + Math.floor(index / columns) * 25 };
}

export default function MapScreen() {
  const router = useRouter();
  const world = useWorldState();
  const plain = useStore(state => state.showPlainGraph);
  const toggle = useStore(state => state.togglePlainGraph);
  const selectedId = useStore(state => state.selectedTaskId);
  const select = useStore(state => state.selectTask);
  const tasks = world.data?.tasks || [];
  const selected = tasks.find(task => String(task.id) === selectedId) || tasks[0];

  return (
    <View style={styles.root}><ScreenScaffold>
      <View style={styles.header}><View><Text style={styles.kicker}>PROJECT REGION</Text><Text style={styles.title}>{world.data?.region.title || 'Living Atlas'}</Text></View><Pressable onPress={toggle} style={styles.toggle}><Text style={styles.toggleText}>{plain ? 'Mystic atlas' : 'Technical graph'}</Text></Pressable></View>
      {/* Metro's static asset loader requires a literal CommonJS require. */}
      {/* eslint-disable-next-line @typescript-eslint/no-require-imports */}
      <ImageBackground source={require('../../../assets/world-atlas.png')} style={styles.canvas} imageStyle={[styles.atlas, plain && styles.atlasPlain]}>
        <View style={styles.shade}>
          <Svg width="100%" height="330" viewBox="0 0 100 100">
            {tasks.flatMap((task, index) => task.dependencies.map(dep => {
              const from = tasks.findIndex(item => String(item.id) === String(dep));
              if (from < 0) return null;
              const a = coordinate(from, tasks.length); const b = coordinate(index, tasks.length);
              return <Line key={`${dep}:${task.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={plain ? '#8b8396' : '#8ef2df'} strokeWidth={plain ? 0.5 : 1} strokeDasharray={task.status === 'pending' ? '2 2' : undefined} />;
            }))}
            {tasks.map((task, index) => {
              const point = coordinate(index, tasks.length); const chosen = String(task.id) === String(selected?.id);
              const color = task.status === 'completed' ? '#71ece2' : task.allowedActions.submitEvidence ? '#c395ff' : '#74697e';
              return plain
                ? <Rect key={String(task.id)} x={point.x - 5} y={point.y - 3} width="10" height="6" rx="1" fill="#181121" stroke={color} strokeWidth={chosen ? 1.5 : .8} onPress={() => select(task.id)} />
                : <Circle key={String(task.id)} cx={point.x} cy={point.y} r={chosen ? 5 : 3.8} fill="#171021" stroke={color} strokeWidth={chosen ? 1.8 : 1} onPress={() => select(task.id)} />;
            })}
          </Svg>
        </View>
      </ImageBackground>
      {selected && <View style={styles.detail}><View style={styles.detailTop}><Text style={styles.nodeType}>{selected.status.replaceAll('_', ' ')}</Text><Text style={styles.taskId}>TASK {selected.id}</Text></View><Text style={styles.nodeTitle}>{selected.title}</Text><Text style={styles.nodeText}>{selected.objective || 'No objective supplied.'}</Text><Pressable style={styles.open} onPress={() => router.push(`/completion/${selected.id}`)}><Text style={styles.openText}>Open thread detail</Text></Pressable></View>}
      <View style={styles.future}><Text style={styles.futureTitle}>Beyond the mist</Text><Text style={styles.futureText}>Welcome Center · Library · Town Hall · Federation HQ · Dungeon Chains · Community Market</Text><Text style={styles.futureFlag}>Future venues remain feature-flagged until their contracts and economies are authoritative.</Text></View>
    </ScreenScaffold></View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void }, header: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, kicker: { color: '#8ef2df', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 }, title: { color: '#fff', fontWeight: '900', fontSize: 23, marginTop: 4 },
  toggle: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12, backgroundColor: '#251b32' }, toggleText: { color: '#c8b2df', fontSize: 11 }, canvas: { height: 330, marginHorizontal: 12, overflow: 'hidden', borderRadius: 20, borderWidth: 1, borderColor: '#4d3961' }, atlas: { opacity: .72 }, atlasPlain: { opacity: .16 }, shade: { flex: 1, backgroundColor: 'rgba(6,3,12,.18)' },
  detail: { margin: 12, padding: 16, borderRadius: 17, backgroundColor: '#181121', borderWidth: 1, borderColor: '#352742' }, detailTop: { flexDirection: 'row', justifyContent: 'space-between' }, nodeType: { color: '#b78ee5', fontSize: 10, textTransform: 'uppercase', fontWeight: '800' }, taskId: { color: '#716679', fontSize: 9 }, nodeTitle: { color: '#fff', fontSize: 20, fontWeight: '900', marginTop: 7 }, nodeText: { color: '#a99caf', lineHeight: 18, marginTop: 6 }, open: { marginTop: 13, padding: 11, alignItems: 'center', borderRadius: 11, backgroundColor: '#5f3c91' }, openText: { color: '#fff', fontWeight: '800' },
  future: { margin: 12, marginTop: 3, padding: 15, backgroundColor: '#12101b', borderRadius: 16 }, futureTitle: { color: '#f1d68f', fontWeight: '900' }, futureText: { color: '#afa1ba', lineHeight: 18, marginTop: 6 }, futureFlag: { color: '#71677a', fontSize: 10, marginTop: 8 },
});
