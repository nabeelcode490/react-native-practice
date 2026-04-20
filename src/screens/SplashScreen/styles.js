import {StyleSheet} from 'react-native'
import Colors from '../../constants/Colors'
import {FontWeight} from '../../constants/Fonts';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    fontSize: wp(16),
    fontWeight: FontWeight.bold,
    color: Colors.white,
    marginBottom: wp(3),
  },
  tagline: {
    fontSize: wp(5),
    color: Colors.primaryLight,
    marginBottom: wp(16),
  },
  spinner: {
    marginTop: wp(7),
  },
});

export default styles;
