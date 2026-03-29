import { Switch } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';

const FnSwitch = ({
  value = false,
  onValueChange = () => {},
  disabled = false,
}) => {
  const theme = useThemeHook();

  const trackColor = {
    true: theme.switchTrackActive,
    false: theme.switchTrackInactive,
  };

  return (
    <Switch
      trackColor={trackColor}
      thumbColor={theme.background}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    />
  );
};

export default FnSwitch;
