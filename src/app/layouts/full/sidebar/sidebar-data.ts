import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'solar:widget-add-line-duotone',
    route: '/dashboard',
  },
  {
    navCap: 'Document',
    divider: true
  },
  {
    displayName: 'list',
    route:'document/list',
    iconName:'solar:list-rounded-line-duotone'
  },
  {
    displayName: 'upload',
    route:'document/upload',
    iconName:'solar:upload-rounded-line-duotone'

  },
 
  {
    navCap: 'Auth',
    divider: true
  },
  {
    displayName: 'Login',
    iconName: 'solar:login-3-line-duotone',
    route: '/authentication/login',
  },
  {
    displayName: 'Register',
    iconName: 'solar:user-plus-rounded-line-duotone',
    route: '/authentication/register',
  },
 
];
