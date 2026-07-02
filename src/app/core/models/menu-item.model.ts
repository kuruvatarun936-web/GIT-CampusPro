export interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  badge?: string;
  children?: MenuItem[];
}

export interface MenuGroup {
  label: string;
  icon?: string;
  items: MenuItem[];
}
