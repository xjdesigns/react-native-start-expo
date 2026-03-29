import { Text } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { getFontFamily } from '../utils/Font';

const FnText = ({
  text = '',
  fontSize = 16,
  disableDarkTheme = false,
  fnTextStyles,
}) => {
  const theme = useThemeHook({disableDarkTheme});
  const fontFamily = getFontFamily(fnTextStyles);

  const textStyles = {
    fontSize,
    color: theme.text,
    ...fnTextStyles,
    ...fontFamily,
  };

  return <Text style={textStyles}>{text}</Text>;
};

export default FnText;
