import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
const About = () => {
  return (
    <View style={styles.container }>
      <Text style={styles.title}> My About Page</Text>
      <Link href="/" style={styles.link}> Back Home </Link>
       <Link href="/contact" style={styles.link}>Contacts Page</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'

  },
  title:{
    fontWeight:'bold',
    fontSize:18

  },
  link:{
    borderBottomWidth:1,
     marginVertical:12
  }
})