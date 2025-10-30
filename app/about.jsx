import { StyleSheet, Text, View, Image } from 'react-native'
import { Link } from 'expo-router'
import Logo from '../assets/MBI Logo.png'

const About = () => {
  return (
    <View style={styles.container}>
        <Image source={Logo} style={styles.img} />

        <Text style={styles.title}>About Page</Text>
        <Text style={styles.subtitle}>Learn more about Mynd Bodi Institute.</Text>

        <View style={styles.card}> 
            <Link href="/" style={styles.Link}>Go to Home Page</Link>
        </View>

    </View>
  )
}

export default About

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 400,
    height: 250,
    marginVertical: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'italic',
    marginTop: 10,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 20,
    borderRadius: 5,
    boxShadow: '0 4px 4px rgba(0, 0, 0, 0.1)',
  },
  Link: {
    boarderBottomWidth: 1,
    fontSize: 16,
    color: 'blue',
    textDecorationLine: 'underline',
  },
})