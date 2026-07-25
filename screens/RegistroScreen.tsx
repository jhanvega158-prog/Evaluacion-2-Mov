import { Alert, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'
import { supabase } from '../supabase/Config'

export default function RegistroScreen({ navigation }: any) {

    const [correo, setCorreo] = useState('')
    const [contrasenia, setContrasenia] = useState('')
    const [usuario, setUsuario] = useState('')
    const [celular, setCelular] = useState('')

    async function registro() {

        const { data, error } = await supabase.auth.signUp({
            email: correo,
            password: contrasenia
        })

        if (error == null) {

            guardarUsuario(data.user?.id as string)
            Alert.alert("Registro exitoso")
            navigation.navigate("Login")

        } else {

            Alert.alert("Error", error.message)

        }

    }

    async function guardarUsuario(uid: string) {

        const { error } = await supabase
            .from('usuario')
            .insert({
                uid: uid,
                correo: correo,
                usuario: usuario,
                celular: celular
            })

    }

    return (

        <View style={estilosGlobal.container}>

            <Text style={estilosGlobal.titulo}>
                REGISTRO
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
                secureTextEntry
                onChangeText={setContrasenia}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Ingrese usuario"
                onChangeText={setUsuario}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Número de celular"
                onChangeText={setCelular}
                style={estilosGlobal.input}
            />

            <Button
                title="Registro"
                onPress={() => registro()}
            />

            <Text
                onPress={() => navigation.navigate('Login')}
            >
                ¿Ya tienes cuenta? Inicia sesión
            </Text>

        </View>

    )
}

const styles = StyleSheet.create({})