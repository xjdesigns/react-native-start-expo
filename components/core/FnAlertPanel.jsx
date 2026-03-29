import { Linking, View } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { COLORS } from '../../utils/Colors';
import FnIcon from './FnIcon';
import FnPressable from './FnPressable';
import FnText from './FnText';

const FnAlertPanel = ({
  title,
  message,
  type = 'info',
  action,
  actionTitle = '',
  useRadius = false,
}) => {
  const theme = useThemeHook();

  const BG_COLORS = {
    info: theme.lightBlueBackground,
    success: COLORS.success,
    warning: COLORS.warning,
    danger: COLORS.danger,
  };

  const ICONS = {
    info: 'info',
    success: 'check',
    warning: 'warning',
    danger: 'warning-diamond',
  };

  const alertPanel = {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: BG_COLORS[type],
    borderRadius: useRadius ? 12 : 0,
  };

  const alertText = {
    flex: 1,
  };

  const titleText = {
    fontSize: 18,
  };

  const msgText = {
    fontSize: 14,
    marginBottom: action ? 8 : 0,
  };

  const iconStyle = {
    marginRight: 8,
    fontSize: 24,
  };

  const handleClick = () => {
    Linking.openSettings();
  };

  return (
    <View style={alertPanel}>
      <View>
        <FnIcon name={ICONS[type]} fnIconStyles={iconStyle} />
      </View>
      <View style={alertText}>
        {title && (
          <FnText
            text={title}
            fnTextStyles={titleText}
            disableDarkTheme={true}
          />
        )}
        {message && (
          <FnText
            text={message}
            fnTextStyles={msgText}
            disableDarkTheme={true}
          />
        )}
        {action && (
          <FnPressable
            text={actionTitle}
            onPress={handleClick}
            disableDarkTheme={true}
            size="small"
          />
        )}
      </View>
    </View>
  );
};

export default FnAlertPanel;
