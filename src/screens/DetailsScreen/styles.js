import {StyleSheet} from 'react-native';
import Colors from '../../constants/Colors';
import {setSize, setFont, setHeight} from '../../utils/responsive';
import {FontWeight} from '../../constants/Fonts';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  backButton: {
    padding: setSize(25),
    paddingTop: setSize(40),
  },
  backText: {
    fontSize: setFont(22),
    color: Colors.primary,
  },
  content: {
    padding: setSize(35),
  },
  productName: {
    fontSize: setFont(40),
    fontWeight: FontWeight.bold,
    color: Colors.textDark,
    marginBottom: setSize(4),
  },
  productPrice: {
    fontSize: setFont(22),
    color: Colors.primary,
    fontWeight: FontWeight.semiBold,
    marginBottom: setSize(24),
  },
  divider: {
    height: setSize(2),
    backgroundColor: Colors.white,
    marginBottom: setSize(20),
  },
  sectionLabel: {
    fontSize: setFont(13),
    fontWeight: FontWeight.semiBold,
    color: Colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: setSize(1.5),
    marginBottom: setSize(10),
  },
  description: {
    fontSize: setFont(16),
    color: Colors.textDark,
    lineHeight: setSize(24),
    marginBottom: setSize(40),
  },
  cartButton: {
    backgroundColor: Colors.primary,
    padding: setSize(8),
    borderRadius: setSize(8),
    alignItems: 'center',
  },
  cartButtonText: {
    color: Colors.white,
    fontSize: setFont(16),
    fontWeight: FontWeight.semiBold,
  },
});

export default styles;