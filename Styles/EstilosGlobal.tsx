import { StyleSheet } from 'react-native'

export const estilosGlobal = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20
    },

    containerSuperior: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        padding: 20
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 25,
        textAlign: 'center'
    },

    subtitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center'
    },

    texto: {
        fontSize: 16,
        marginBottom: 10,
        textAlign: 'center'
    },

    textoPerfil: {
        fontSize: 16,
        marginBottom: 8
    },

    input: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        padding: 12,
        marginBottom: 15,
        width: '85%',
        backgroundColor: 'white'
    },

    boton: {
        backgroundColor: '#222222',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 5,
        marginTop: 10,
        width: '60%',
        alignItems: 'center'
    },

    textoBoton: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold'
    },

    imagenGrande: {
        width: 180,
        height: 180,
        resizeMode: 'contain',
        marginBottom: 20
    },

    imagenMediana: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
        marginBottom: 20
    },

    imagenPequena: {
        width: 70,
        height: 70,
        resizeMode: 'contain'
    },

    desarrollador: {
        position: 'absolute',
        bottom: 30,
        fontSize: 15
    },

    lista: {
        width: '100%'
    },

    tarjeta: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 15,
        marginBottom: 12,
        backgroundColor: 'white'
    },

    nombreEstudiante: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5
    },

    datosEstudiante: {
        fontSize: 15,
        marginBottom: 3
    },

    modalFondo: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
        justifyContent: 'center'
    },

    modalContenido: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 25,
        width: '80%',
        alignItems: 'center'
    },

    seccionPerfil: {
        width: '90%',
        borderWidth: 1,
        borderColor: '#dddddd',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
        backgroundColor: 'white'
    },

    tituloSeccion: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 12
    },

    filaPerfil: {
        borderBottomWidth: 1,
        borderBottomColor: '#eeeeee',
        paddingVertical: 10
    },

    botonesFila: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginTop: 15
    }

})