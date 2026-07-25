import { Alert, Button, Image, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'
import { supabase } from '../supabase/Config'

export default function LoginScreen({ navigation }: any) {

    const [correo, setCorreo] = useState('')
    const [contrasenia, setContrasenia] = useState('')

    async function login() {

        const { data, error } = await supabase.auth.signInWithPassword({
            email: correo,
            password: contrasenia,
        })

        if (error == null) {
            navigation.navigate("Tabs")
        } else {
            Alert.alert("Error", error.message)
        }

    }

    return (
        <View style={estilosGlobal.container}>

            <Text style={estilosGlobal.titulo}>
                LOGIN
            </Text>

            <Image
                source={require('../assets/icon.png')}
                style={estilosGlobal.imagenGrande}
            />

            <TextInput
                placeholder="Ingrese correo"
                onChangeText={setCorreo}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Ingrese contraseña"
                onChangeText={setContrasenia}
                style={estilosGlobal.input}
            />

            <Button
                title="Login"
                onPress={() => login()}
            />
            <Text
                onPress={() => navigation.navigate('Registro')}
            >
                No tienes cuenta? Regístrate aquí
            </Text>

        </View>
    )
}