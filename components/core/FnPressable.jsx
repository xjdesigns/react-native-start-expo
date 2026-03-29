import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import { getFontFamily } from '../../utils/Font';
import FnIcon from './FnIcon';

const SIZE_HP = {
  small: 18,
  normal: 32,
};

const SIZE_VP = {
  small: 10,
  normal: 18,
};

const SIZE_TEXT = {
  small: 12,
  normal: 18,
};

export const FnPressable = ({
  text = '',
  onPress = () => {},
  size = 'normal',
  disabled = false,
  loading = false,
  inverted = false,
  disableDarkTheme = false,
  fnBtnStyles,
  fnBtnTextStyles,
  rightIcon = null,
}) => {
  const theme = useThemeHook({disableDarkTheme});
  const fontFamily = getFontFamily(fnBtnTextStyles);

  const btnStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inverted ? 'transparent' : theme.buttonBackground,
    paddingVertical: SIZE_VP[size],
    paddingHorizontal: SIZE_HP[size],
    borderRadius: 40,
    opacity: disabled ? 0.7 : 1,
    ...fnBtnStyles,
  };

  const btnText = {
    color: inverted ? theme.text : theme.buttonText,
    fontSize: SIZE_TEXT[size],
    textAlign: 'center',
    ...fnBtnTextStyles,
    ...fontFamily,
  };

  const loadingStyle = {
    fontSize: SIZE_TEXT[size],
    color: theme.buttonText,
    paddingTop: 4, // Small padding to avoid the jump on iOS
  };

  const iconStyle = {
    marginLeft: 8,
    fontSize: 20,
  };

  return (
    <TouchableOpacity style={btnStyle} onPress={onPress} disabled={disabled}>
      {loading ? (
        <ActivityIndicator style={loadingStyle} />
      ) : (
        <>
          <Text style={btnText}>{text}</Text>
          {rightIcon && <FnIcon name={rightIcon} fnIconStyles={iconStyle} />}
        </>
      )}
    </TouchableOpacity>
  );
};

export default FnPressable;
