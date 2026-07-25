import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { estilosGlobal } from '../Styles/EstilosGlobal'
import { supabase } from '../supabase/Config'
import { Usuario } from '../types/tipos'

export default function PerfilScreen() {

  const [usuario, setUsuario] = useState<Usuario[]>([])

  // para trae el usuario activo
  async function leerUsuario(uid: string) {

    const { data, error } = await supabase
      .from('usuario')
      .select()
      .eq("uid", uid)

    setUsuario(data as Usuario[])
  }

  async function cargarSesion() {

    const { data, error } = await supabase.auth.getSession()

    leerUsuario(data.session?.user.id as string)
  }

  //esta funcion la usamos para abrir la ventana
  useEffect(() => {

    cargarSesion()

  }, [])

  return (

    <View style={estilosGlobal.container}>

      <Text style={{ fontSize: 25 }}>
        PERFIL
      </Text>

      {
        usuario.length > 0

          ? <View>

              <View>

                <Text style={{ fontSize: 20 }}>
                  INFORMACIÓN PERSONAL
                </Text>

                <Text>
                  Usuario: {usuario[0].usuario}
                </Text>

                <Text>
                  Celular: {usuario[0].celular}
                </Text>

              </View>

              <View>

                <Text style={{ fontSize: 20 }}>
                  INFORMACIÓN DE LA CUENTA
                </Text>

                <Text>
                  Correo: {usuario[0].correo}
                </Text>

              </View>

            </View>

          : <ActivityIndicator size={40} />
      }

    </View>
  )
}

const styles = StyleSheet.create({})