import { useNavigation } from '@react-navigation/native';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { useThemeHook } from '../../hooks/theme-hook';
import { COLORS } from '../../utils/Colors';
import {
    UNSUBSCRIBE_IN_PROGRESS,
    UNSUBSCRIBE_LABELS,
    UNSUBSCRIBE_REQUEST_SENT,
    UNSUBSCRIBE_SUBMITTED,
    UNSUBSCRIBE_SUCCEEDED,
} from '../constants/mail';
import { UNSUBSCRIBE_DETAILS_ROUTE } from '../constants/routes';
import { setSelectedUnsubscribe } from '../store/mail';
import { emailImagePlaceholder } from '../utils/Images';
import { mailValueIsNull } from '../utils/Mail';
import FnIcon from './FnIcon';
import FnText from './FnText';
dayjs.extend(relativeTime);

const BLUR_HASH = 'L6PQ874n01~q~q~qIUIUxuxubHM{';

function FnUnsubscribeContent({data = {}}) {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {senderName: sName, receiptDate, status, presignedUrl} = data;
  const displayImage = presignedUrl ?? emailImagePlaceholder;
  const theme = useThemeHook();

  const handleUnsubscribeDetails = () => {
    dispatch(setSelectedUnsubscribe({selectedUnsubscribe: data}));
    navigation.navigate(UNSUBSCRIBE_DETAILS_ROUTE);
  };

  const statusColorMap = {
    [UNSUBSCRIBE_SUBMITTED]: {
      bg: theme.unsubSubmittedBg,
      icon: theme.unsubSubmittedIcon,
      text: theme.unsubSubmittedText,
    },
    [UNSUBSCRIBE_IN_PROGRESS]: {
      bg: theme.unsubWarnBg,
      icon: theme.unsubWarnIcon,
      text: theme.unsubWarnText,
    },
    [UNSUBSCRIBE_REQUEST_SENT]: {
      bg: theme.unsubWarnBg,
      icon: theme.unsubWarnIcon,
      text: theme.unsubWarnText,
    },
    [UNSUBSCRIBE_SUCCEEDED]: {
      bg: theme.unsubSuccessBg,
      icon: theme.unsubSuccessIcon,
      text: theme.unsubSuccessText,
    },
  };

  const baseRing = {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    marginRight: 8,
  };

  const assignBgColorMap = mailStatus => {
    return {
      ...baseRing,
      backgroundColor: statusColorMap[mailStatus].bg,
    };
  };

  const assignIconColor = mailStatus => {
    return {
      color: statusColorMap[mailStatus].icon,
    };
  };

  const assignTextColor = mailStatus => {
    return {
      color: statusColorMap[mailStatus].text,
    };
  };

  return (
    <Pressable style={styles.mailContent} onPress={handleUnsubscribeDetails}>
      <View style={assignBgColorMap(status)}>
        <FnIcon name="prohibited" fnIconStyles={assignIconColor(status)} />
      </View>
      <View style={styles.mailInfo}>
        <FnText
          text={mailValueIsNull(sName)}
          fnTextStyles={styles.senderText}
        />
        <FnText
          text={dayjs(receiptDate).fromNow()}
          fnTextStyles={styles.subjectText}
        />
        <FnText
          text={UNSUBSCRIBE_LABELS[status]}
          fnTextStyles={assignTextColor(status)}
        />
      </View>
      {displayImage && (
        <Image
          source={displayImage}
          style={styles.img}
          contentFit="cover"
          cachePolicy="memory"
          placeholder={{blurhash: BLUR_HASH}}
          transition={400}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mailContent: {
    flexDirection: 'row',
    marginBottom: 18,
    paddingHorizontal: 20,
  },
  mailInfo: {
    flex: 1,
  },
  senderText: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 4,
  },
  subjectText: {
    fontSize: 16,
    color: COLORS.darkergray,
    marginBottom: 4,
  },
  img: {
    width: 60,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.mediumgray,
  },
});

export default FnUnsubscribeContent;
