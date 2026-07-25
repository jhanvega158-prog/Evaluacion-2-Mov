import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'
import { supabase } from '../supabase/Config'
import { Estudiante } from '../types/tipos'
import ItemEstudiante from '../components/ItemEstudiante'

export default function LeerScreen() {

  const [estudiante, setEstudiante] = useState<Estudiante[]>([])

  //trae los estudiantes
  async function leerEstudiante(uid: string) {

    const { data, error } = await supabase
      .from('estudiante')
      .select()
      .eq("uid", uid)

    setEstudiante(data as Estudiante[])
  }

  //cargar sesion activa
  async function cargarSesion() {

    const { data, error } = await supabase.auth.getSession()

    leerEstudiante(data.session?.user.id as string)
  }

  //Ejecuta la funcion al abrir la ventana leer
  useEffect(() => {

    cargarSesion()

  }, [])

  return (

    <View style={estilosGlobal.container}>

      <Text>ESTUDIANTES</Text>

      {
        estudiante.length > 0

          ? <FlatList
              data={estudiante}
              renderItem={({ item }) =>
                <ItemEstudiante item={item} />
              }
            />

          : <ActivityIndicator size={40} />
      }

    </View>
  )
}

const styles = StyleSheet.create({})