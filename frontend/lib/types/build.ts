export interface BuildItem {
  item_id: string;
  name: string;
  icon_url?: string;
  price?: number;
  order?: number;
}

export interface BuildEmblem {
  emblem_id: string;
  name: string;
  icon_url?: string;
}

export interface BuildSpell {
  spell_id: string;
  name: string;
  icon_url?: string;
}

export interface HeroBuild {
  id?: number;
  title?: string;
  source?: string;
  items: BuildItem[];
  emblems?: BuildEmblem[];
  spells?: BuildSpell[];
  notes?: string;
}

export interface GameItem {
  item_id_ext: string;
  name: string;
  category?: string;
  tier?: number;
  price?: number;
  icon_url?: string;
  description?: string;
  stats?: Record<string, number>;
}
