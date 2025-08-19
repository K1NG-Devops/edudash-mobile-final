import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>['name']>;

const MAPPING: IconMapping = {
  'house.fill': 'home', 'house': 'home', 'chevron.right': 'chevron-right', 'chevron.left': 'chevron-left',
  'paperplane.fill': 'send', 'arrow.up.right': 'trending-up', 'magnifyingglass': 'search', 'xmark': 'close',
  'xmark.circle': 'cancel', 'person.circle.fill': 'account-circle', 'person.fill': 'person', 'person': 'person',
  'person.3.sequence.fill': 'groups', 'chart.line.uptrend.xyaxis': 'trending-up', 'dollarsign.circle.fill': 'attach-money',
  'message.fill': 'message', 'bell': 'notifications', 'bell.fill': 'notifications', 'clock': 'schedule',
  'video.fill': 'videocam', 'gamecontroller.fill': 'sports-esports', 'plus.circle.fill': 'add-circle', 'plus': 'add',
  'checkmark.circle.fill': 'check-circle', 'exclamationmark.triangle.fill': 'warning', 'qrcode.viewfinder': 'qr-code-scanner',
  'trash': 'delete', 'envelope': 'email', 'envelope.fill': 'email', 'phone.fill': 'phone', 'lock.fill': 'lock', 'lock': 'lock',
  'person.3': 'groups', 'gear': 'settings', 'chart.bar.doc.horizontal': 'bar-chart', 'video.bubble.left.fill': 'video-call',
  'arrow.right.circle.fill': 'arrow-forward', 'eye.fill': 'visibility', 'person.fill.checkmark': 'verified-user', 'person.fill.xmark': 'person-remove',
  'line.3.horizontal.decrease': 'filter-list', 'arrow.clockwise': 'refresh', 'figure.2.and.child.holdinghands': 'family-restroom',
  'questionmark.circle': 'help', 'info.circle': 'info', 'lock.shield': 'security', 'calendar': 'event', 'gearshape': 'settings',
  'creditcard.fill': 'payment', 'location.fill': 'place', 'figure.run': 'directions-run', 'folder.fill': 'folder', 'moon.fill': 'nights-stay',
  'sun.max.fill': 'wb-sunny', 'star.fill': 'star', 'line.3.horizontal': 'menu', 'globe': 'public', 'brain.head.profile': 'psychology',
  'graduationcap.fill': 'school', 'building.2': 'business', 'doc.text.fill': 'description'
};

export function IconSymbol({ name, size = 24, color, style }: { name: string; size?: number; color: string | OpaqueColorValue; style?: StyleProp<TextStyle>; }) {
  const mapped = MAPPING[name];
  const safeName = mapped || 'help';
  if (!mapped && process.env.NODE_ENV !== 'production') {
    console.warn(`[IconSymbol] Unmapped icon name "${name}". Falling back to "${safeName}".`);
  }
  return <MaterialIcons color={color} size={size} name={safeName} style={style} />;
}

export default IconSymbol;
