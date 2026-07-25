import { Button, Image, Text, View } from 'react-native'
import React from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={estilosGlobal.container}>

      <Text style={estilosGlobal.titulo}>
        WELCOME
      </Text>

      <Image
        source={require('../assets/icon.png')}
        style={estilosGlobal.imagenGrande}
      />

      <Button
        title='LOGIN'
        onPress={() => navigation.navigate('Login')}
      />

      <Button
        title='REGISTRO'
        onPress={() => navigation.navigate('Registro')}
      />

      <Text style={estilosGlobal.desarrollador}>
        Desarrollado por: Jhan Vega
      </Text>

    </View>
  )
}