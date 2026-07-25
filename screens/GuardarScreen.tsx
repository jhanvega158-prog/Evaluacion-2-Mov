import { Alert, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'
import { supabase } from '../supabase/Config'

export default function GuardarScreen() {

    const [cedula, setCedula] = useState('')
    const [nombre, setNombre] = useState('')
    const [edad, setEdad] = useState('')
    const [curso, setCurso] = useState('')

    async function guardar() {

        if (Number(edad) < 18) {
            Alert.alert(
                'Error',
                'No se permite registrar estudiantes menores de edad'
            )
            return
        }

        if (curso.toLowerCase() == 'angular') {

            Alert.alert(
                'Confirmación',
                'Para tomar el curso de Angular es necesario conocer desarrollo web. ¿Desea continuar?',
                [
                    {
                        text: 'No'
                    },
                    {
                        text: 'Sí',
                        onPress: () => guardarEstudiante()
                    }
                ]
            )

        } else {
            guardarEstudiante()
        }
    }

    async function guardarEstudiante() {

        const { data } = await supabase.auth.getSession()

        const uid = data.session?.user.id

        const { error } = await supabase
            .from('estudiante')
            .insert({
                uid: uid,
                cedula: cedula,
                nombre: nombre,
                edad: Number(edad),
                curso: curso
            })

        if (error == null) {

            Alert.alert(
                'Éxito',
                'La operación se realizó con éxito'
            )

            setCedula('')
            setNombre('')
            setEdad('')
            setCurso('')

        } else {

            Alert.alert(
                'Error',
                error.message
            )

        }
    }

    return (
        <View style={estilosGlobal.container}>

            <Text style={estilosGlobal.titulo}>
                Operaciones
            </Text>

            <Image
                source={require('../assets/icon.png')}
                style={estilosGlobal.imagenGrande}
            />

            <TextInput
                placeholder="Cédula"
                value={cedula}
                onChangeText={setCedula}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Nombre del estudiante"
                value={nombre}
                onChangeText={setNombre}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Edad del estudiante"
                value={edad}
                onChangeText={setEdad}
                style={estilosGlobal.input}
            />

            <TextInput
                placeholder="Curso"
                value={curso}
                onChangeText={setCurso}
                style={estilosGlobal.input}
            />

            <Button
                title="Guardar"
                onPress={() => guardar()}
            />

        </View>
    )
}

const styles = StyleSheet.create({})