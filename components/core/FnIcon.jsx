import { Text } from 'react-native';
import { COLORS } from '../../utils/Colors';

// https://phosphoricons.com/?q=%22%22&weight=%22regular%22
const FnIcon = ({name = '', size = 16, color = COLORS.black, fnIconStyles}) => {
  const iconStyle = {
    fontSize: size,
    color,
    ...fnIconStyles,
    fontFamily: 'Phosphor-Regular',
  };

  return <Text style={iconStyle}>{name}</Text>;
};

export default FnIcon;
