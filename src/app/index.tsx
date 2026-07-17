import React from 'react';
import { Redirect, useLocalSearchParams } from 'expo-router';

export default function RealmEntry() {
  const { projectId } = useLocalSearchParams<{ projectId?: string }>();
  return <Redirect href={{ pathname: '/(tabs)/home', params: projectId ? { projectId } : {} }} />;
}
