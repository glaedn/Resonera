import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useWorldState } from '../../data/queries';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

export default function AttuneScreen() {
  const world = useWorldState();
  const resources = world.data?.resources;
  return <View style={styles.root}><ScreenScaffold><View style={styles.content}>
    <View style={styles.hero}><Text style={styles.sigil}>✦</Text><Text style={styles.kicker}>CERBANIMO PROGRESSION</Text><Text style={styles.title}>Attunement Constellation</Text><Text style={styles.copy}>This sheet is read-only. Skill levels and boons appear only after a committed settlement.</Text></View>
    <View style={styles.balance}><Text style={styles.value}>{resources?.balance ?? '—'}</Text><Text style={styles.label}>{resources?.tokenType || 'Community Coin'}</Text></View>
    {(resources?.experience || []).map((skill, index: number) => <View key={String(skill.id || skill.name || index)} style={styles.skill}><View style={styles.orb}/><View style={styles.skillBody}><Text style={styles.skillName}>{skill.name || skill.skillName || `Discipline ${index + 1}`}</Text><Text style={styles.skillMeta}>Level {skill.level ?? '—'} · {skill.exp ?? skill.xp ?? 0} XP</Text></View></View>)}
    {!resources?.experience?.length && <View style={styles.empty}><Text style={styles.emptyTitle}>The constellation awaits its first settled boon.</Text><Text style={styles.emptyText}>Complete an accepted task to create replay-safe skill XP events in Cerbanimo.</Text></View>}
  </View></ScreenScaffold></View>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:tokens.colors.surface.void},content:{padding:16,gap:12},hero:{alignItems:'center',padding:24,borderRadius:20,backgroundColor:'#1b1325',borderWidth:1,borderColor:'#4b3760'},sigil:{color:'#9ff7ec',fontSize:44},kicker:{color:'#a98bd1',fontSize:9,letterSpacing:1.3,fontWeight:'900',marginTop:7},title:{color:'#fff',fontSize:24,fontWeight:'900',marginTop:5},copy:{color:'#a89cad',textAlign:'center',lineHeight:18,marginTop:8},balance:{padding:17,borderRadius:16,backgroundColor:'#211d17',borderWidth:1,borderColor:'#55472a'},value:{color:'#f5da8d',fontWeight:'900',fontSize:28},label:{color:'#ad9c75',marginTop:2},skill:{flexDirection:'row',alignItems:'center',padding:14,backgroundColor:'#15101d',borderRadius:15},orb:{width:30,height:30,borderRadius:15,borderWidth:2,borderColor:'#8ef2df',backgroundColor:'#24433e',marginRight:12},skillBody:{flex:1},skillName:{color:'#fff',fontWeight:'800'},skillMeta:{color:'#8d8195',fontSize:11,marginTop:3},empty:{padding:18,borderRadius:16,backgroundColor:'#15101d'},emptyTitle:{color:'#e6dce9',fontWeight:'800'},emptyText:{color:'#8f8494',lineHeight:17,marginTop:5}});
