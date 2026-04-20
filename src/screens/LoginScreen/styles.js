import {StyleSheet} from 'react-native'
import Colors from '../../constants/Colors';
import {FontWeight} from '../../constants/Fonts';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: wp(8),
    justifyContent: 'center',
  },
  title: { fontSize: wp(13), fontWeight: 'bold', marginBottom: wp(1) },
  subtitle: { color: Colors.textLight, marginBottom: wp(13) },
  label: { fontSize: wp(5), color: Colors.textDark, marginBottom: wp(4), fontWeight: FontWeight.medium },
  input: {
    backgroundColor: Colors.white,
    borderWidth: wp(0.3),
    borderColor: Colors.borderDark,
    borderRadius: wp(3),
    padding: wp(4),
    fontSize: wp(5),
    marginBottom: wp(1),
  },
  inputError: { borderColor: Colors.error },
  errorText: { color: Colors.error, fontSize: wp(4), marginBottom: wp(6.5) },

  button: {
    backgroundColor: Colors.textLight,
    paddingVertical: wp(6),
    borderRadius: wp(4),
    alignItems: 'center',
    marginTop: hp('10%'),
  },
  buttonText: {
    color: Colors.white,
    fontSize: wp(5),
    fontWeight: FontWeight.bold,
  },
});

export default styles;









// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.white,
//     padding: wp(8),
//     justifyContent: 'center',
//   },
//   title: { fontSize: wp(13), fontWeight: 'bold', marginBottom: wp(1) },
//   subtitle: { color: Colors.textLight, marginBottom: wp(13) },
//   label: { fontSize: wp(5), color: Colors.textDark, marginBottom: wp(4), fontWeight: '500' },
//   input: {
//     backgroundColor: Colors.white,
//     borderWidth: 1,
//     borderColor: Colors.borderDark,
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 15,
//     marginBottom: 4,
//   },
//   inputError: { borderColor: Colors.error },
//   errorText: { color: Colors.error, fontSize: 12, marginBottom: 16 },

//   button: {
//     backgroundColor: Colors.textLight,
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: hp('10%'),
//   },
//   buttonText: {
//     color: Colors.white,
//     fontSize: 16,
//     fontWeight: FontWeight.bold,
//   },
// });

// export default styles;