import { StyleSheet } from 'react-native';

export const settingsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050507', 
        paddingTop: 60,
    },
  
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 32,
        gap: 16,
    },
    botaoVoltar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#0f1015',
        borderWidth: 1,
        borderColor: '#1c1d24',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tituloHeader: {
        fontSize: 20,
        fontWeight: '800',
        color: '#ffffff',
    },
 
    menuContainer: {
        paddingHorizontal: 24,
        gap: 12,
    },
    botaoOpcao: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#0f1015',
        borderWidth: 0.2,
        borderColor: '#8a4fff57',
        paddingHorizontal: 20,
        height: 56,
        borderRadius: 16,
    },
    esquerdaOpcao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    textoOpcao: {
        fontSize: 15,
        fontWeight: '600',
        color: '#ffffff',
    },
    // Botão Destacado de Sair
    botaoSair: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fd00000c', 
        borderWidth: 1,
        borderColor: '#ff00003a',
        height: 56,
        borderRadius: 16,
        marginTop: 32,
        gap: 10,
    },
    textoSair: {
        fontSize: 15,
        fontWeight: '700',
        color: '#ff453a',
    }
});
