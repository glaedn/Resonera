export interface PlayerAttributes {
  wisdom: number;
  empathy: number;
  courage: number;
  focus: number;
  ingenuity: number;
  voice: number;
  insight: number;
  roots: number;
  heart: number;
}

export interface PlayerProfile {
  name: string;
  title: string;
  role: string;
  avatar: string;
  attributes: PlayerAttributes;
}
