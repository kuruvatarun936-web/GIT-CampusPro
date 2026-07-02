import { MenuGroup } from '../models/menu-item.model';

export const APP_MENU: MenuGroup[] = [
  {
    label: 'Dashboard',
    icon: 'fa-solid fa-gauge-high',
    items: [{ label: 'Overview', icon: 'fa-solid fa-chart-pie', route: '/dashboard' }]
  },
  {
    label: 'Master',
    icon: 'fa-solid fa-layer-group',
    items: [
      { label: 'Colleges', icon: 'fa-solid fa-building-columns', route: '/colleges' },
      { label: 'Students', icon: 'fa-solid fa-user-graduate', route: '/students' },
      { label: 'Trainers', icon: 'fa-solid fa-chalkboard-user', route: '/students' }
    ]
  },
  {
    label: 'Assessment',
    icon: 'fa-solid fa-file-pen',
    items: [
      { label: 'Question Bank', icon: 'fa-solid fa-question-circle', route: '/question-bank' },
      { label: 'Assessments', icon: 'fa-solid fa-file-pen', route: '/assessments' },
      { label: 'Results', icon: 'fa-solid fa-chart-line', route: '/results' }
    ]
  },
  {
    label: 'Training',
    icon: 'fa-solid fa-graduation-cap',
    items: [
      { label: 'Batches', icon: 'fa-solid fa-users', route: '/students' },
      { label: 'Attendance', icon: 'fa-solid fa-clipboard-check', route: '/assessments' }
    ]
  },
  {
    label: 'Placement',
    icon: 'fa-solid fa-briefcase',
    items: [
      { label: 'Companies', icon: 'fa-solid fa-building', route: '/placements' },
      { label: 'Placements', icon: 'fa-solid fa-briefcase', route: '/placements' }
    ]
  },
  {
    label: 'Reports',
    icon: 'fa-solid fa-chart-pie',
    items: [{ label: 'Reports', icon: 'fa-solid fa-chart-pie', route: '/reports' }]
  },
  {
    label: 'Settings',
    icon: 'fa-solid fa-gear',
    items: [{ label: 'Settings', icon: 'fa-solid fa-gear', route: '/settings' }]
  }
];
