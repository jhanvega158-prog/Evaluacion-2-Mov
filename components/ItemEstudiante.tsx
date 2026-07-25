import { Button, Modal, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function ItemEstudiante(props: any) {

  const estudiante = props.item

  const [modal, setModal] = useState(false)

  return (

    <View>

      <TouchableOpacity onPress={() => setModal(true)}>

        <Text>Nombre: {estudiante.nombre}</Text>
        <Text>Edad: {estudiante.edad}</Text>

      </TouchableOpacity>

      <Modal visible={modal}>

        <View>

          <Text>Nombre: {estudiante.nombre}</Text>
          <Text>Edad: {estudiante.edad}</Text>
          <Text>Curso: {estudiante.curso}</Text>

          <Button
            title="Cerrar"
            onPress={() => setModal(false)}
          />

        </View>

      </Modal>

    </View>
  )
}