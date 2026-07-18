import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useCerbanimoAuth } from '../../auth/CerbanimoAuthProvider';
import type { AtlasProject } from '../../contracts/cerbanimo';
import { useAtlasState, useWorldState } from '../../data/queries';
import { AtlasScene, COMMUNITY_CENTER_POINTS } from '../../features/atlas/AtlasScene';
import {
  COMMUNITY_VENUES,
  chunkNodes,
  communityToAtlasNode,
  projectToAtlasNode,
  taskToAtlasNode,
  type AtlasSceneNode,
} from '../../features/atlas/atlasModel';
import { useStore } from '../../state/store';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

type AtlasLevel = 'project' | 'community' | 'region';

function projectFallback(name: string, id: string, taskCount: number, completedTaskCount: number): AtlasProject {
  return {
    id,
    name,
    description: 'The currently attuned Cerbanimo project.',
    status: 'active',
    visibility: 'private',
    communityId: null,
    communityName: null,
    taskCount,
    completedTaskCount,
  };
}

function independentCommunityNode(projectCount: number): AtlasSceneNode {
  return {
    id: 'community:independent',
    loreLabel: 'The Unfederated Reach',
    plainLabel: 'Independent expeditions',
    description: 'Active projects that are not yet anchored to a Cerbanimo community.',
    skillTags: [`${projectCount} expeditions`, 'Independent'],
    status: 'active',
    kind: 'community',
    sourceId: 'independent',
    actionLabel: 'Enter community atlas',
  };
}

function AtlasHeader({
  level,
  title,
  plain,
  onBack,
  onLevel,
  onToggle,
}: {
  level: AtlasLevel;
  title: string;
  plain: boolean;
  onBack: () => void;
  onLevel: (level: AtlasLevel) => void;
  onToggle: () => void;
}) {
  const auth = useCerbanimoAuth();
  const levelLabel =
    level === 'project' ? 'PROJECT DUNGEON' : level === 'community' ? 'COMMUNITY CENTER' : 'REGIONAL ATLAS';
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.kicker}>{levelLabel}</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={onToggle} style={styles.sightToggle}>
          <Text style={styles.sightText}>{plain ? 'Mystic sight' : 'Technical sight'}</Text>
        </Pressable>
      </View>
      <View style={styles.accountRow}>
        <View style={[styles.accountDot, auth.isAuthenticated && styles.accountDotLive]} />
        <Text numberOfLines={1} style={styles.accountText}>
          {auth.isAuthenticated
            ? `Attuned as ${auth.displayName || 'Cerbanimo Attuner'}`
            : auth.tokenSource === 'development'
              ? 'Local test realm · sign in for your atlas'
              : 'Cerbanimo account not connected'}
        </Text>
        {!auth.isAuthenticated ? (
          <Pressable
            accessibilityRole="button"
            disabled={auth.isLoggingIn}
            onPress={() => void auth.login()}
            style={styles.signIn}
          >
            {auth.isLoggingIn ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.signInText}>Sign in</Text>
            )}
          </Pressable>
        ) : null}
      </View>
      {auth.error ? (
        <Text accessibilityRole="alert" style={styles.authError}>
          {auth.error}
        </Text>
      ) : null}
      <View style={styles.breadcrumbRow}>
        {level !== 'region' ? (
          <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹ {level === 'project' ? 'Community' : 'Region'}</Text>
          </Pressable>
        ) : (
          <View style={styles.backSpacer} />
        )}
        <View style={styles.breadcrumbs}>
          {(['region', 'community', 'project'] as const).map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => onLevel(item)}
              style={[styles.crumb, level === item && styles.crumbOn]}
            >
              <Text style={[styles.crumbText, level === item && styles.crumbTextOn]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

export default function MapScreen() {
  const router = useRouter();
  const world = useWorldState();
  const atlas = useAtlasState();
  const plain = useStore((state) => state.showPlainGraph);
  const togglePlain = useStore((state) => state.togglePlainGraph);
  const activeProjectId = useStore((state) => state.activeProjectId);
  const selectProject = useStore((state) => state.selectProject);
  const selectedTaskId = useStore((state) => state.selectedTaskId);
  const selectTask = useStore((state) => state.selectTask);
  const [level, setLevel] = useState<AtlasLevel>('project');
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);

  const projects = atlas.data?.projects || [];
  const liveProject = projects.find((project) => String(project.id) === String(activeProjectId));
  const currentProject =
    liveProject ||
    projectFallback(
      world.data?.region.title || `Project ${activeProjectId || 'unbound'}`,
      activeProjectId,
      world.data?.tasks.length || 0,
      world.data?.tasks.filter((task) => task.status === 'completed').length || 0
    );
  const currentCommunityKey = liveProject?.communityId == null ? 'independent' : String(liveProject.communityId);
  const communityKey = selectedCommunityId || currentCommunityKey;
  const selectedCommunity = [
    ...(atlas.data?.communities.active || []),
    ...(atlas.data?.communities.adjacent || []),
  ].find((community) => String(community.id) === communityKey);

  const communityProjects = projects.filter((project) =>
    communityKey === 'independent' ? project.communityId == null : String(project.communityId) === communityKey
  );
  if (
    !communityProjects.some((project) => String(project.id) === String(currentProject.id)) &&
    communityKey === currentCommunityKey
  ) {
    communityProjects.unshift(currentProject);
  }

  const taskNodes = useMemo(() => (world.data?.tasks || []).map(taskToAtlasNode), [world.data?.tasks]);
  const taskChunks = chunkNodes(taskNodes);
  const taskByNodeId = new Map((world.data?.tasks || []).map((task) => [`task:${task.id}`, task]));
  const selectedTaskNodeId = selectedTaskId == null ? null : `task:${selectedTaskId}`;

  const activeCommunities = atlas.data?.communities.active || [];
  const adjacentCommunities = atlas.data?.communities.adjacent || [];
  const regionNodes = [...activeCommunities, ...adjacentCommunities].map(communityToAtlasNode);
  const independentProjects = projects.filter((project) => project.communityId == null);
  if (independentProjects.length > 0) regionNodes.push(independentCommunityNode(independentProjects.length));
  const regionChunks = chunkNodes(regionNodes);

  const venueNodes = COMMUNITY_VENUES.map((node) =>
    node.id === 'venue:dungeons'
      ? {
          ...node,
          status: communityProjects.length > 0 ? ('active' as const) : ('planned' as const),
          skillTags: [`${communityProjects.length} active projects`],
        }
      : node
  );
  const dungeonOpen = focusedNodeId === 'venue:dungeons';

  function enterProject(projectId: string | number) {
    selectProject(projectId);
    setLevel('project');
    setFocusedNodeId(null);
    selectTask(null);
  }

  function enterCommunity(node: AtlasSceneNode) {
    if (node.sourceId == null) return;
    setSelectedCommunityId(String(node.sourceId));
    setLevel('community');
    setFocusedNodeId(null);
  }

  function navigateLevel(next: AtlasLevel) {
    if (next === 'community' && !selectedCommunityId) setSelectedCommunityId(currentCommunityKey);
    setLevel(next);
    setFocusedNodeId(null);
  }

  const headerTitle =
    level === 'project'
      ? world.data?.region.title || currentProject.name
      : level === 'community'
        ? selectedCommunity?.name || liveProject?.communityName || 'Independent Expedition Commons'
        : atlas.data?.actor.location.state ||
          atlas.data?.actor.location.country ||
          'Your active and neighboring realms';

  return (
    <View style={styles.root}>
      <ScreenScaffold>
        <AtlasHeader
          level={level}
          title={headerTitle}
          plain={plain}
          onBack={() => navigateLevel(level === 'project' ? 'community' : 'region')}
          onLevel={navigateLevel}
          onToggle={togglePlain}
        />

        {atlas.isLoading ? <ActivityIndicator style={styles.loader} color="#8ef2df" /> : null}
        {atlas.error ? (
          <View style={styles.notice} accessibilityRole="alert">
            <Text style={styles.noticeTitle}>Personal atlas unavailable</Text>
            <Text style={styles.noticeText}>{atlas.error.message}</Text>
            <Text style={styles.noticeHint}>
              The currently selected project can remain visible from its local realm link, but community and regional
              values require Cerbanimo account attunement.
            </Text>
          </View>
        ) : null}

        {level === 'project' ? (
          <View>
            <View style={styles.introRow}>
              <View>
                <Text style={styles.sectionKicker}>DUNGEON CHAIN</Text>
                <Text style={styles.sectionTitle}>A luminous path through real work</Text>
              </View>
              <Text style={styles.count}>{taskNodes.length} waypoints</Text>
            </View>
            {world.isLoading ? <ActivityIndicator style={styles.loader} color="#c79cff" /> : null}
            {world.error && !world.data ? (
              <View style={styles.notice}>
                <Text style={styles.noticeTitle}>This dungeon is veiled</Text>
                <Text style={styles.noticeText}>{world.error.message}</Text>
              </View>
            ) : null}
            {taskChunks.map((nodes, chunkIndex) => {
              const nodeIds = new Set(nodes.map((node) => node.id));
              const connections = nodes.flatMap((node) => {
                const task = taskByNodeId.get(node.id);
                return (
                  task?.dependencies
                    .map((dependency) => [`task:${dependency}`, node.id] as [string, string])
                    .filter(([from]) => nodeIds.has(from)) || []
                );
              });
              return (
                <AtlasScene
                  key={`task-chunk:${chunkIndex}`}
                  nodes={nodes}
                  selectedId={selectedTaskNodeId}
                  plain={plain}
                  connections={connections}
                  tileLabel={`DUNGEON SPAN ${chunkIndex + 1} / ${taskChunks.length}`}
                  onSelect={(node) => selectTask(node.sourceId || null)}
                  onOpen={(node) => node.sourceId != null && router.push(`/completion/${node.sourceId}`)}
                />
              );
            })}
            {taskNodes.length === 0 && !world.isLoading ? (
              <Text style={styles.empty}>No task waypoints have been revealed for this project.</Text>
            ) : null}
          </View>
        ) : null}

        {level === 'community' ? (
          <View>
            <View style={styles.introRow}>
              <View>
                <Text style={styles.sectionKicker}>CIVIC HEART</Text>
                <Text style={styles.sectionTitle}>The Community Center</Text>
              </View>
              <Text style={styles.count}>{communityProjects.length} dungeons</Text>
            </View>
            <AtlasScene
              nodes={venueNodes}
              selectedId={focusedNodeId}
              plain={plain}
              image="community"
              points={COMMUNITY_CENTER_POINTS}
              tileLabel="COMMUNITY CENTER · HEART CHUNK"
              onSelect={(node) => setFocusedNodeId((current) => (current === node.id ? null : node.id))}
            />
            {dungeonOpen ? (
              <View style={styles.dungeonBranches} accessibilityLiveRegion="polite">
                <View style={styles.branchStem} />
                <Text style={styles.branchKicker}>THE ROOTS UNFURL</Text>
                <Text style={styles.branchTitle}>Active project dungeons</Text>
                <Text style={styles.branchCopy}>
                  Each expedition below is a live Cerbanimo project. Enter one to reveal its task waypoints and
                  dependencies.
                </Text>
                {communityProjects.map((project, index) => {
                  const node = projectToAtlasNode(project);
                  return (
                    <Pressable
                      key={String(project.id)}
                      accessibilityRole="button"
                      onPress={() => enterProject(project.id)}
                      style={[styles.branchCard, index % 2 === 1 && styles.branchCardRight]}
                    >
                      <View style={styles.branchOrb}>
                        <Text style={styles.branchRune}>◇</Text>
                      </View>
                      <View style={styles.branchBody}>
                        <Text style={styles.branchNodeTitle}>{plain ? node.plainLabel : node.loreLabel}</Text>
                        <Text style={styles.branchTags}>{node.skillTags.join(' · ')}</Text>
                      </View>
                      <Text style={styles.branchArrow}>›</Text>
                    </Pressable>
                  );
                })}
                {communityProjects.length === 0 ? (
                  <Text style={styles.empty}>No active project dungeons are anchored to this community.</Text>
                ) : null}
              </View>
            ) : null}
          </View>
        ) : null}

        {level === 'region' ? (
          <View>
            <View style={styles.introRow}>
              <View>
                <Text style={styles.sectionKicker}>FEDERATION VIEW</Text>
                <Text style={styles.sectionTitle}>Active and adjacent communities</Text>
              </View>
              <Text style={styles.count}>{regionNodes.length} realms</Text>
            </View>
            {regionChunks.map((nodes, index) => (
              <AtlasScene
                key={`region:${index}`}
                nodes={nodes}
                selectedId={focusedNodeId}
                plain={plain}
                tileLabel={`REGIONAL CHUNK ${index + 1} / ${regionChunks.length}`}
                onSelect={(node) => setFocusedNodeId((current) => (current === node.id ? null : node.id))}
                onOpen={enterCommunity}
              />
            ))}
            {regionNodes.length === 0 && !atlas.isLoading ? (
              <View style={styles.notice}>
                <Text style={styles.noticeTitle}>No communities charted yet</Text>
                <Text style={styles.noticeText}>
                  Complete your Cerbanimo profile location or join a community to reveal active and nearby realms.
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}

        <View style={styles.atlasFooter}>
          <Text style={styles.footerTitle}>The atlas grows in authoritative chunks</Text>
          <Text style={styles.footerText}>
            New projects tile outward as dungeon spans. Membership and location reveal community and regional chunks;
            the client never invents rewards, access, or adjacency.
          </Text>
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  header: { padding: 16, paddingBottom: 10, backgroundColor: '#0d0915' },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  headerTitleWrap: { flex: 1 },
  kicker: { color: '#8ef2df', fontSize: 8.5, fontWeight: '900', letterSpacing: 1.4 },
  title: { color: '#fff9ef', fontSize: 22, lineHeight: 26, fontWeight: '900', marginTop: 4 },
  sightToggle: {
    minHeight: 42,
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: '#251a31',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sightText: { color: '#d5c2e4', fontSize: 10, fontWeight: '800' },
  accountRow: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    paddingLeft: 9,
    borderRadius: 12,
    backgroundColor: '#15101e',
  },
  accountDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#74697e', marginRight: 7 },
  accountDotLive: { backgroundColor: '#8ef2df', shadowColor: '#8ef2df', shadowOpacity: 0.8, shadowRadius: 5 },
  accountText: { color: '#9d91a7', fontSize: 9.5, flex: 1 },
  signIn: {
    minWidth: 58,
    minHeight: 34,
    borderRadius: 10,
    backgroundColor: '#5e3f91',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInText: { color: '#fff', fontWeight: '900', fontSize: 10 },
  authError: { color: '#ffaaa2', fontSize: 10, marginTop: 6 },
  breadcrumbRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  backButton: {
    minWidth: 78,
    minHeight: 38,
    borderRadius: 11,
    backgroundColor: '#1c1526',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },
  backText: { color: '#d9cae4', fontWeight: '800', fontSize: 10 },
  backSpacer: { width: 78 },
  breadcrumbs: { flex: 1, flexDirection: 'row', justifyContent: 'flex-end', gap: 4 },
  crumb: { paddingHorizontal: 7, paddingVertical: 6, borderRadius: 9 },
  crumbOn: { backgroundColor: '#29413f', borderWidth: 1, borderColor: '#72d7cc' },
  crumbText: { color: '#716679', fontSize: 8, textTransform: 'uppercase', fontWeight: '800' },
  crumbTextOn: { color: '#aef8ee' },
  introRow: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  sectionKicker: { color: '#b48ce3', fontSize: 8, fontWeight: '900', letterSpacing: 1.2 },
  sectionTitle: { color: '#f5edf8', fontSize: 16, fontWeight: '900', marginTop: 3, maxWidth: 390 },
  count: { color: '#86798f', fontSize: 9 },
  loader: { marginVertical: 20 },
  notice: {
    margin: 12,
    padding: 15,
    borderRadius: 16,
    backgroundColor: '#21172c',
    borderWidth: 1,
    borderColor: '#6f4d82',
  },
  noticeTitle: { color: '#fff', fontSize: 15, fontWeight: '900' },
  noticeText: { color: '#e4cfea', marginTop: 6, lineHeight: 17 },
  noticeHint: { color: '#aa99b5', marginTop: 8, fontSize: 10, lineHeight: 14 },
  empty: { color: '#8e8298', fontStyle: 'italic', padding: 16, textAlign: 'center' },
  dungeonBranches: {
    marginHorizontal: 18,
    marginTop: -4,
    marginBottom: 18,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#130e1c',
    borderWidth: 1,
    borderColor: '#3d2d4d',
    overflow: 'hidden',
  },
  branchStem: { position: 'absolute', left: 31, top: 90, bottom: 20, width: 2, backgroundColor: '#4c837d' },
  branchKicker: { color: '#8ef2df', fontSize: 8, fontWeight: '900', letterSpacing: 1.2 },
  branchTitle: { color: '#fff', fontSize: 19, fontWeight: '900', marginTop: 4 },
  branchCopy: { color: '#9e92a7', fontSize: 11, lineHeight: 16, marginTop: 5, marginBottom: 12 },
  branchCard: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    marginRight: 18,
    padding: 9,
    borderRadius: 14,
    backgroundColor: '#1c1427',
    borderWidth: 1,
    borderColor: '#392848',
  },
  branchCardRight: { marginLeft: 18, marginRight: 0 },
  branchOrb: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#244540',
    borderWidth: 1,
    borderColor: '#8ef2df',
  },
  branchRune: { color: '#bffbf3', fontSize: 12 },
  branchBody: { flex: 1, marginLeft: 9 },
  branchNodeTitle: { color: '#f6eef8', fontSize: 11, fontWeight: '900' },
  branchTags: { color: '#887b91', fontSize: 8.5, marginTop: 4 },
  branchArrow: { color: '#caa8ec', fontSize: 24 },
  atlasFooter: {
    margin: 14,
    marginTop: 2,
    padding: 15,
    borderRadius: 17,
    backgroundColor: '#110d18',
    borderWidth: 1,
    borderColor: '#292033',
  },
  footerTitle: { color: '#f1d68f', fontWeight: '900' },
  footerText: { color: '#8e8495', fontSize: 10.5, lineHeight: 16, marginTop: 5 },
});
