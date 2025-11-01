import { StyleSheet, Text, View ,Image} from 'react-native'
import Logo from '../assets/img/logo.jpg'
import { Link} from 'expo-router'
const Home = () => {
  return (
    <>
     <View style={styles.container} >
      <Image source={Logo} style={styles.img} />
      <Text style={styles.title} >Haytam Raba</Text>
      <Text>Hello my name is Haytam Raba</Text>
      <Link href="/about" style={styles.link}>About Page</Link>
      <Link href="/contact" style={styles.link}>Contacts Page</Link>
    </View>
    </>
   
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    justifyContent:"center",
  },
  img:{
    marginVertical: 20,
    width:200,
    height:150
  },
  title:{
    fontWeight:'bold',
    fontSize:18
  },
   link:{
    borderBottomWidth:1,
    marginVertical:10
  }

})