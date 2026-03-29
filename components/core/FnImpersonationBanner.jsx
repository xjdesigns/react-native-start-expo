import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { COLORS } from '../../utils/Colors';
import FnText from './FnText';

const FnImpersonationBanner = () => {
  const {impersonation} = useSelector(state => state.user);

  const bannerStyle = {
    backgroundColor: COLORS.warning,
    padding: 3,
  };

  const bannerText = {
    color: COLORS.black,
    fontSize: 13,
    textAlign: 'center',
  };

  return (
    <>
      {impersonation && (
        <View style={bannerStyle}>
          <FnText
            text={`Impersonating - ${impersonation?.email ?? 'N/A'}`}
            fnTextStyles={bannerText}
          />
        </View>
      )}
    </>
  );
};

export default FnImpersonationBanner;
